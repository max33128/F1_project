import pandas as pd

FEATURE_COLUMNS = [
    "session_key",
    "driver_number",
    "lap_number",
    "stint_number",
    "tyre_age",
    "tyre_degradation",
    "fuel_load",
    "compound_encoded",
    "compound_time_loss",
    "session_lap_baseline",
    "circuit_key",
    "session_type_encoded",
    "is_race",
    "is_qualifying",
    "is_practice"
]
TARGET_COLUMN = "lap_duration"

COMPOUND_MAPPING = {
    "SOFT": 0,
    "MEDIUM": 1,
    "HARD": 2,
    "INTERMEDIATE": 3,
    "WET": 4,
    "UNKNOWN": 5,
}

COMPOUND_TIME_LOSS = {
    "SOFT": 0.0,
    "MEDIUM": 0.5,
    "HARD": 1.0,
    "INTERMEDIATE": 2.5,
    "WET": 4.0,
    "UNKNOWN": 1.5,
}


def get_compound_time_loss(compound):
    if compound is None or pd.isna(compound):
        return COMPOUND_TIME_LOSS["UNKNOWN"]

    return COMPOUND_TIME_LOSS.get(
        str(compound).strip().upper(),
        COMPOUND_TIME_LOSS["UNKNOWN"],
    )


def encode_compound(compound):
    if not compound:
        return COMPOUND_MAPPING["UNKNOWN"]

    return COMPOUND_MAPPING.get(
        str(compound).upper(),
        COMPOUND_MAPPING["UNKNOWN"]
    )


def prepare_lap_time_dataset(rows):
    df = pd.DataFrame(rows)

    df = df.dropna(subset=[TARGET_COLUMN])

    df["compound_encoded"] = df["compound"].apply(encode_compound)
    df["compound_time_loss"] = df["compound"].apply(get_compound_time_loss)

    for column in FEATURE_COLUMNS:
        if column not in df.columns:
            df[column] = 0

    df = df.fillna(0)

    x = df[FEATURE_COLUMNS]
    y = df[TARGET_COLUMN]

    return x, y
