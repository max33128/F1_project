from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.openf1_service import OpenF1Service

from app.ML.predictor import predict_lap_time, get_feature_importance
from app.ML.train import train_lap_time_model
from app.ML.dataset_builder import (
    build_lap_time_training_rows,
    build_multi_session_lap_time_training_rows,
    encode_session_type,
)
from app.ML.features import encode_compound, get_compound_time_loss

router = APIRouter(
    prefix="/ml",
    tags=["ML"]
)


class LapTimePredictionRequest(BaseModel):
    session_key: int = Field(..., ge=0)
    driver_number: int = Field(..., ge=1)
    lap_number: int = Field(..., ge=1)
    stint_number: int = Field(1, ge=0)
    tyre_age: int = Field(0, ge=0)
    compound: str = "UNKNOWN"


class MultiSessionTrainingRequest(BaseModel):
    session_keys: list[int]


def calculate_session_lap_baseline(session_key: int):
    laps = OpenF1Service.get_laps(session_key) or []

    valid_durations = []

    for lap in laps:
        lap_duration = lap.get("lap_duration")

        if lap_duration is None:
            continue

        try:
            lap_duration = float(lap_duration)
        except (TypeError, ValueError):
            continue

        if 60 <= lap_duration <= 140:
            valid_durations.append(lap_duration)

    if not valid_durations:
        return 90

    return round(
        sum(valid_durations) / len(valid_durations),
        3
    )


@router.post("/train-lap-time-multi")
def train_lap_time_multi_endpoint(payload: MultiSessionTrainingRequest):
    try:
        rows = build_multi_session_lap_time_training_rows(payload.session_keys)
        result = train_lap_time_model(rows)

        return {
            "message": "Multi-session lap time model trained successfully",
            "session_keys": payload.session_keys,
            "training_rows": len(rows),
            "result": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Multi-session training failed: {str(error)}"
        )


@router.get("/feature-importance")
def feature_importance_endpoint():
    try:
        importance = get_feature_importance()

        return {
            "message": "Feature importance loaded successfully",
            "features": importance
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load feature importance: {str(error)}"
        )


@router.post("/train-lap-time")
def train_lap_time_endpoint(session_key: int):
    try:
        rows = build_lap_time_training_rows(session_key)
        result = train_lap_time_model(rows)

        return {
            "message": "Lap time model trained successfully",
            "session_key": session_key,
            "training_rows": len(rows),
            "result": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Training failed: {str(error)}"
        )


@router.post("/predict-lap-time")
def predict_lap_time_endpoint(payload: LapTimePredictionRequest):
    try:
        data = payload.model_dump()

        compound = data.pop("compound")
        session_key = data["session_key"]

        sessions = OpenF1Service.get_sessions()

        session_info = next(
            (
                session for session in sessions
                if session.get("session_key") == session_key
            ),
            {}
        )

        session_type = session_info.get("session_type", "Race")

        data["circuit_key"] = session_info.get("circuit_key", 0)

        data["session_type_encoded"] = encode_session_type(session_type)

        data["is_race"] = 1 if session_type == "Race" else 0
        data["is_qualifying"] = 1 if session_type == "Qualifying" else 0
        data["is_practice"] = 1 if session_type == "Practice" else 0

        data["compound_encoded"] = encode_compound(compound)
        data["compound_time_loss"] = get_compound_time_loss(compound)

        compound_degradation = {
            "SOFT": 1.0,
            "MEDIUM": 0.7,
            "HARD": 0.45,
            "INTERMEDIATE": 1.3,
            "WET": 1.6,
        }

        degradation_factor = compound_degradation.get(
            compound.upper(),
            0.8
        )

        data["tyre_degradation"] = data["tyre_age"] * degradation_factor
        data["fuel_load"] = max(0, 60 - data["lap_number"])

        data["session_lap_baseline"] = calculate_session_lap_baseline(
            session_key
        )

        result = predict_lap_time(data)

        return {
            "message": "Lap time predicted successfully",
            "input": data,
            "result": result
        }

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail="Model file not found. Train the model first."
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )