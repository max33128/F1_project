import time
from datetime import timedelta
from dateutil.parser import isoparse

from app.services.openf1_service import OpenF1Service


def log(message: str):
    print(f"[DATASET] {message}")


def safe_float(value, default=0):
    try:
        if value is None:
            return default
        return float(value)
    except (TypeError, ValueError):
        return default


def encode_session_type(session_type):
    mapping = {
        "Practice": 0,
        "Qualifying": 1,
        "Race": 2,
    }

    return mapping.get(session_type, -1)


def get_driver_stint_info(stints, driver_number, lap_number):
    for stint in stints:
        if stint.get("driver_number") != driver_number:
            continue

        start_lap = stint.get("lap_start")
        end_lap = stint.get("lap_end")

        if start_lap is None or end_lap is None:
            continue

        if start_lap <= lap_number <= end_lap:
            return {
                "stint_number": stint.get("stint_number", 0),
                "compound": stint.get("compound", "UNKNOWN"),
                "tyre_age": max(0, lap_number - start_lap),
            }

    return {
        "stint_number": 0,
        "compound": "UNKNOWN",
        "tyre_age": 0,
    }


def get_lap_telemetry_averages(telemetry_data, lap_start, lap_duration):
    if not telemetry_data or lap_start is None or lap_duration is None:
        return {
            "speed_avg": 0,
            "throttle_avg": 0,
            "brake_avg": 0,
        }

    try:
        lap_start_time = isoparse(lap_start)
        lap_end_time = lap_start_time + timedelta(seconds=lap_duration)
    except Exception:
        return {
            "speed_avg": 0,
            "throttle_avg": 0,
            "brake_avg": 0,
        }

    lap_samples = []

    for item in telemetry_data:
        item_date = item.get("date")

        if not item_date:
            continue

        try:
            item_time = isoparse(item_date)
        except Exception:
            continue

        if lap_start_time <= item_time <= lap_end_time:
            lap_samples.append(item)

    if not lap_samples:
        return {
            "speed_avg": 0,
            "throttle_avg": 0,
            "brake_avg": 0,
        }

    count = len(lap_samples)

    return {
        "speed_avg": sum(safe_float(x.get("speed")) for x in lap_samples) / count,
        "throttle_avg": sum(safe_float(x.get("throttle")) for x in lap_samples) / count,
        "brake_avg": sum(safe_float(x.get("brake")) for x in lap_samples) / count,
    }


def get_compound_degradation_factor(compound):
    factors = {
        "SOFT": 1.0,
        "MEDIUM": 0.7,
        "HARD": 0.45,
        "INTERMEDIATE": 1.3,
        "WET": 1.6,
        "UNKNOWN": 0.8,
    }

    if not compound:
        return factors["UNKNOWN"]

    return factors.get(str(compound).upper(), factors["UNKNOWN"])


def build_lap_time_training_rows(session_key: int, use_telemetry: bool = False):
    started_at = time.time()

    log(f"Loading session {session_key}")

    laps = OpenF1Service.get_laps(session_key) or []
    stints = OpenF1Service.get_stints(session_key) or []
    sessions = OpenF1Service.get_sessions() or []

    log(f"Session {session_key}: laps={len(laps)}, stints={len(stints)}")

    session_info = next(
        (
            session for session in sessions
            if session.get("session_key") == session_key
        ),
        {}
    )

    session_type = session_info.get("session_type", "Unknown")
    circuit_key = session_info.get("circuit_key", 0)

    session_type_encoded = encode_session_type(session_type)

    is_race = 1 if session_type == "Race" else 0
    is_qualifying = 1 if session_type == "Qualifying" else 0
    is_practice = 1 if session_type == "Practice" else 0

    valid_lap_durations = [
        safe_float(lap.get("lap_duration"))
        for lap in laps
        if lap.get("lap_duration") is not None
    ]

    valid_lap_durations = [
        duration for duration in valid_lap_durations
        if 60 <= duration <= 130
    ]

    session_lap_baseline = (
        sum(valid_lap_durations) / len(valid_lap_durations)
        if valid_lap_durations
        else 0
    )

    rows = []
    telemetry_cache = {}

    for index, lap in enumerate(laps, start=1):
        lap_duration = lap.get("lap_duration")
        driver_number = lap.get("driver_number")
        lap_number = lap.get("lap_number")

        if lap_duration is None or driver_number is None or lap_number is None:
            continue

        lap_duration = safe_float(lap_duration)

        if lap_duration < 60 or lap_duration > 130:
            continue

        lap_number = int(safe_float(lap_number))
        driver_number = int(safe_float(driver_number))

        if lap_duration <= 0:
            continue

        if index % 50 == 0:
            log(f"Session {session_key}: processed {index}/{len(laps)} laps")

        stint_info = get_driver_stint_info(
            stints=stints,
            driver_number=driver_number,
            lap_number=lap_number,
        )

        telemetry = {
            "speed_avg": 0,
            "throttle_avg": 0,
            "brake_avg": 0,
        }

        if use_telemetry:
            if driver_number not in telemetry_cache:
                log(
                    f"Requesting telemetry: "
                    f"session={session_key}, driver={driver_number}"
                )

                try:
                    telemetry_cache[driver_number] = OpenF1Service.get_car_data(
                        session_key=session_key,
                        driver_number=driver_number,
                    ) or []

                    log(
                        f"Telemetry received: "
                        f"session={session_key}, driver={driver_number}, "
                        f"samples={len(telemetry_cache[driver_number])}"
                    )

                except Exception as error:
                    log(
                        f"Telemetry failed: "
                        f"session={session_key}, driver={driver_number}, "
                        f"error={error}"
                    )

                    telemetry_cache[driver_number] = []

            telemetry = get_lap_telemetry_averages(
                telemetry_data=telemetry_cache[driver_number],
                lap_start=lap.get("date_start"),
                lap_duration=lap_duration,
            )

        degradation_factor = get_compound_degradation_factor(
            stint_info["compound"]
        )

        tyre_degradation = stint_info["tyre_age"] * degradation_factor
        fuel_load = max(0, 60 - lap_number)

        rows.append({
            "session_key": session_key,
            "driver_number": driver_number,
            "lap_number": lap_number,
            "lap_duration": lap_duration,

            "stint_number": stint_info["stint_number"],
            "compound": stint_info["compound"],
            "tyre_age": stint_info["tyre_age"],
            "tyre_degradation": tyre_degradation,
            "fuel_load": fuel_load,

            "session_lap_baseline": round(session_lap_baseline, 3),
            "circuit_key": circuit_key,
            "session_type_encoded": session_type_encoded,
            "is_race": is_race,
            "is_qualifying": is_qualifying,
            "is_practice": is_practice


        })

    if not rows:
        raise ValueError(f"No valid lap data found for session {session_key}.")

    log(
        f"Session {session_key} completed: "
        f"rows={len(rows)}, "
        f"time={round(time.time() - started_at, 2)} sec"
    )

    return rows


def build_multi_session_lap_time_training_rows(
    session_keys,
    use_telemetry: bool = False
):
    started_at = time.time()

    all_rows = []

    log(f"Starting multi-session dataset build: {session_keys}")
    log(f"Telemetry enabled: {use_telemetry}")

    for session_key in session_keys:
        try:
            rows = build_lap_time_training_rows(
                session_key=session_key,
                use_telemetry=use_telemetry,
            )

            all_rows.extend(rows)

            log(
                f"Session {session_key} added. "
                f"Total rows: {len(all_rows)}"
            )

        except Exception as error:
            log(f"Failed to load session {session_key}: {error}")

    if not all_rows:
        raise ValueError("No valid training rows found.")

    log(
        f"Dataset build completed: "
        f"rows={len(all_rows)}, "
        f"time={round(time.time() - started_at, 2)} sec"
    )

    return all_rows