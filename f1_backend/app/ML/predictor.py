import joblib
import pandas as pd

from pathlib import Path

from app.ML.features import FEATURE_COLUMNS

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "lap_time_model.pkl"

model = None
model_features = FEATURE_COLUMNS
model_metrics = {}


def load_model():
    global model
    global model_features
    global model_metrics

    if model is not None:
        return

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            "Model file not found. Train the model first."
        )

    loaded_data = joblib.load(MODEL_PATH)

    if isinstance(loaded_data, dict):
        model = loaded_data["model"]
        model_features = loaded_data.get(
            "features",
            FEATURE_COLUMNS
        )
        model_metrics = loaded_data.get(
            "metrics",
            {}
        )
    else:
        model = loaded_data
        model_features = FEATURE_COLUMNS
        model_metrics = {}


def predict_lap_time(features: dict):
    load_model()

    default_features = {
        
        "session_lap_baseline": 90,
        "stint_number": 1,
    }

    prepared_features = {}

    for feature in model_features:
        prepared_features[feature] = features.get(
            feature,
            default_features.get(feature, 0)
        )

    input_df = pd.DataFrame([prepared_features])

    prediction = model.predict(input_df)[0]

    return {
        "predicted_lap_time": round(float(prediction), 3),
        "model_metrics": model_metrics,
        "features_used": model_features,
        "input_features": prepared_features
    }


def get_feature_importance():
    load_model()

    if not hasattr(model, "feature_importances_"):
        raise ValueError(
            "Current model does not support feature importance."
        )

    importances = model.feature_importances_

    result = []

    for feature, importance in zip(
            model_features,
            importances
    ):
        result.append({
            "feature": feature,
            "importance": round(float(importance), 4)
        })

    result.sort(
        key=lambda item: item["importance"],
        reverse=True
    )

    return result