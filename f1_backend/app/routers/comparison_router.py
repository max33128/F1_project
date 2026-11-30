from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.services.comparison_service import ComparisonService

router = APIRouter(
    prefix="/comparison",
    tags=["Comparison"]
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/drivers")
def compare_drivers(
        driver1_id: int,
        driver2_id: int,
        db: Session = Depends(get_db)
):
    return ComparisonService.compare_drivers(
        db=db,
        driver1_id=driver1_id,
        driver2_id=driver2_id
    )
@router.get("/statistics")
def compare_driver_statistics(
        driver1_id: int,
        driver2_id: int,
        db: Session = Depends(get_db)
):
    return ComparisonService.compare_driver_statistics(
        db=db,
        driver1_id=driver1_id,
        driver2_id=driver2_id
    )
