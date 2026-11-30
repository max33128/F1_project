from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.services.standings_service import StandingsService

router = APIRouter(
    prefix="/standings",
    tags=["Standings"]
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/drivers")
def get_driver_standings(db: Session = Depends(get_db)):
    return StandingsService.get_driver_standings(db)

@router.get("/constructors")
def get_constructor_standings(db: Session = Depends(get_db)):
    return StandingsService.get_constructor_standings(db)