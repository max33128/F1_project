import requests

from fastapi import APIRouter, HTTPException

from app.services.openf1_service import OpenF1Service


router = APIRouter(
    prefix="/openf1",
    tags=["OpenF1"]
)


@router.get("/sessions")
def get_sessions(year: int | None = None):
    try:
        return OpenF1Service.get_sessions(year=year)

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load sessions: {str(error)}"
        )


@router.get("/drivers")
def get_drivers(session_key: int):
    try:
        return OpenF1Service.get_drivers(session_key=session_key)

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load drivers: {str(error)}"
        )


@router.get("/laps")
def get_laps(session_key: int):
    try:
        return OpenF1Service.get_laps(session_key=session_key)

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load laps: {str(error)}"
        )


@router.get("/stints")
def get_stints(session_key: int):
    try:
        return OpenF1Service.get_stints(session_key=session_key)

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load stints: {str(error)}"
        )


@router.get("/car-data")
def get_car_data(session_key: int, driver_number: int):
    try:
        return OpenF1Service.get_car_data(
            session_key=session_key,
            driver_number=driver_number
        )

    except requests.exceptions.HTTPError as error:
        if error.response is not None and error.response.status_code == 422:
            return []

        raise HTTPException(
            status_code=500,
            detail=f"Failed to load car data: {str(error)}"
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load car data: {str(error)}"
        )


@router.get("/location")
def get_location(session_key: int, driver_number: int):
    try:
        return OpenF1Service.get_location(
            session_key=session_key,
            driver_number=driver_number
        )

    except requests.exceptions.HTTPError as error:
        if error.response is not None and error.response.status_code == 422:
            return []

        raise HTTPException(
            status_code=500,
            detail=f"Failed to load location data: {str(error)}"
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to load location data: {str(error)}"
        )