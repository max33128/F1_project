from fastapi import APIRouter, HTTPException

from app.services.paddock_service import PaddockService


router = APIRouter(
    prefix="/paddock",
    tags=["Around the Paddock"]
)


@router.get("/teams")
def get_current_teams():
    return PaddockService.get_current_teams()


@router.get("/teams/{team_id}")
def get_team_by_id(team_id: str):
    team = PaddockService.get_team_by_id(team_id)

    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")

    return team


@router.get("/drivers")
def get_current_drivers():
    return PaddockService.get_current_drivers()


@router.get("/drivers/{driver_id}")
def get_driver_by_id(driver_id: str):
    driver = PaddockService.get_driver_by_id(driver_id)

    if driver is None:
        raise HTTPException(status_code=404, detail="Driver not found")

    return driver

@router.get("/teams/{team_id}/drivers")
def get_team_drivers(team_id: str):
    drivers = PaddockService.get_drivers_by_team_id(team_id)

    return drivers