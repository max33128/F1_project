from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.repositories.driver_repository import DriverRepository
from app.schemas.driver import DriverCreate
from app.services.comparison_service import ComparisonService
from app.models.race_result import RaceResult

router = APIRouter(
    prefix="/drivers",
    tags=["Drivers"]
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/")
def get_drivers(db: Session = Depends(get_db)):
    return DriverRepository.get_all(db)


@router.get("/search/{name}")
def search_driver(name: str, db: Session = Depends(get_db)):
    return DriverRepository.search_by_name(db, name)


@router.get("/{driver_id}")
def get_driver(driver_id: int, db: Session = Depends(get_db)):
    driver = DriverRepository.get_by_id(db, driver_id)

    if driver is None:
        raise HTTPException(status_code=404, detail="Driver not found")

    return driver


@router.get("/{driver_id}/statistics")
def get_driver_statistics(
        driver_id: int,
        db: Session = Depends(get_db)
):
    driver = DriverRepository.get_by_id(db, driver_id)

    if driver is None:
        raise HTTPException(status_code=404, detail="Driver not found")

    return ComparisonService._get_driver_stats(db, driver)


@router.get("/{driver_id}/race-history")
def get_driver_race_history(
        driver_id: int,
        db: Session = Depends(get_db)
):
    driver = DriverRepository.get_by_id(db, driver_id)

    if driver is None:
        raise HTTPException(
            status_code=404,
            detail="Driver not found"
        )

    results = db.query(RaceResult).filter(
        RaceResult.driver_number == driver.driver_number
    ).all()

    history = []

    for result in results:
        history.append({
            "race_name": f"Session{result.session_key}",
            "session_key": result.session_key,
            "position": result.position,
            "points": result.points
        })

    return history


@router.post("/")
def create_driver(
        driver: DriverCreate,
        db: Session = Depends(get_db)
):
    return DriverRepository.create(db, driver)
