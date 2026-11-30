from sqlalchemy.orm import Session

from app.models.driver import Driver
from app.models.race_result import RaceResult


class RaceResultRepository:

    @staticmethod
    def get_all(db: Session):
        return db.query(RaceResult).all()

    @staticmethod
    def get_by_session_key(db: Session, session_key: int):
        return db.query(RaceResult).filter(
            RaceResult.session_key == session_key
        ).all()

    @staticmethod
    def upsert_from_openf1(db: Session, data: dict):
        session_key = data.get("session_key")
        driver_number = data.get("driver_number")

        existing = db.query(RaceResult).filter(
            RaceResult.session_key == session_key,
            RaceResult.driver_number == driver_number
        ).first()

        driver = db.query(Driver).filter(
            Driver.driver_number == driver_number
        ).first()

        if existing is None:
            existing = RaceResult(
                meeting_key=data.get("meeting_key"),
                session_key=session_key,
                driver_id=driver.id if driver else None,
                driver_number=driver_number,
                position=data.get("position"),
                number_of_laps=data.get("number_of_laps"),
                points=data.get("points"),
                dnf=data.get("dnf", False),
                dns=data.get("dns", False),
                dsq=data.get("dsq", False),
                duration=data.get("duration"),
                gap_to_leader=data.get("gap_to_leader"),
            )
            db.add(existing)
        else:
            existing.position = data.get("position")
            existing.number_of_laps = data.get("number_of_laps")
            existing.points = data.get("points")
            existing.dnf = data.get("dnf", False)
            existing.dns = data.get("dns", False)
            existing.dsq = data.get("dsq", False)
            existing.duration = data.get("duration")
            existing.gap_to_leader = data.get("gap_to_leader")

        db.commit()
        db.refresh(existing)

        return existing