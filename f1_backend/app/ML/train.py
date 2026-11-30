import os
import time
import joblib

from pathlib import Path

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
)
from sklearn.model_selection import train_test_split

from app.ML.features import prepare_lap_time_dataset
from app.ML.model import create_lap_time_model

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
MODEL_PATH = MODEL_DIR / "lap_time_model.pkl"


def log(message: str):
    print(f"[TRAIN] {message}")


def train_lap_time_model(rows):
    started_at = time.time()

    log("Preparing dataset...")

    x, y = prepare_lap_time_dataset(rows)

    log(f"Dataset prepared: rows={len(x)}, features={len(x.columns)}")
    log(f"Features: {list(x.columns)}")

    if len(x) < 10:
        raise ValueError("Not enough data to train model")

    log("Splitting train/test data...")

    x_train, x_test, y_train, y_test = train_test_split(
        x,
        y,
        test_size=0.2,
        random_state=42
    )

    log(f"Train rows: {len(x_train)}")
    log(f"Test rows: {len(x_test)}")

    log("Creating RandomForestRegressor model...")

    model = create_lap_time_model()

    log("Training started...")

    training_started_at = time.time()

    model.fit(x_train, y_train)

    log(
        f"Training finished in "
        f"{round(time.time() - training_started_at, 2)} sec"
    )

    log("Evaluating model...")

    predictions = model.predict(x_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = mean_squared_error(y_test, predictions) ** 0.5
    r2 = r2_score(y_test, predictions)

    metrics = {
        "mae": round(mae, 3),
        "rmse": round(rmse, 3),
        "r2": round(r2, 3),
    }

    log(f"MAE: {metrics['mae']}")
    log(f"RMSE: {metrics['rmse']}")
    log(f"R2: {metrics['r2']}")

    os.makedirs(MODEL_DIR, exist_ok=True)

    model_data = {
        "model": model,
        "features": list(x.columns),
        "metrics": metrics,
    }

    log(f"Saving model to: {MODEL_PATH}")

    joblib.dump(model_data, MODEL_PATH)

    total_time = round(time.time() - started_at, 2)

    log(f"Model saved successfully")
    log(f"Total training time: {total_time} sec")

    return {
        "model_path": str(MODEL_PATH),
        "rows_used": len(x),
        "features": list(x.columns),
        "metrics": metrics,
        "training_time_seconds": total_time,
    }


if __name__ == "__main__":
    print("This file trains the lap time model.")
    print("Call train_lap_time_model(rows) with prepared data.")