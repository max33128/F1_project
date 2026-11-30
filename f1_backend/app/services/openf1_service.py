from sqlalchemy.orm import Session

from app.integrations.openf1_client import OpenF1Client
from app.repositories.driver_repository import DriverRepository
from app.repositories.race_result_repository import RaceResultRepository

class OpenF1Service:

    @staticmethod
    def get_latest_drivers():
        return OpenF1Client.get_drivers()

    @staticmethod
    def get_sessions_by_year(year: int):
        return OpenF1Client.get_sessions(year)

    @staticmethod
    def load_drivers_to_db(db: Session):
        drivers = OpenF1Client.get_drivers()

        saved_drivers = []

        for driver_data in drivers:
            saved_driver = DriverRepository.upsert_from_openf1(
                db=db,
                data=driver_data
            )

            saved_drivers.append({
                "id": saved_driver.id,
                "driver_number": saved_driver.driver_number,
                "broadcast_name": saved_driver.broadcast_name,
                "full_name": saved_driver.full_name,
                "name_acronym": saved_driver.name_acronym,
                "team_name": saved_driver.team_name,
                "country_code": saved_driver.country_code,
                "headshot_url": saved_driver.headshot_url,
            })

        return {
            "message": "Drivers loaded successfully",
            "count": len(saved_drivers),
            "drivers": saved_drivers
        }

    @staticmethod
    def get_session_result(session_key="latest"):
        return OpenF1Client.get_session_result(session_key)

    @staticmethod
    def load_latest_session_result_to_db(db: Session):
        results = OpenF1Client.get_session_result()

        saved_results = []

        for result_data in results:
            saved_result = RaceResultRepository.upsert_from_openf1(
                db=db,
                data=result_data
            )

            saved_results.append({
                "id": saved_result.id,
                "meeting_key": saved_result.meeting_key,
                "session_key": saved_result.session_key,
                "driver_id": saved_result.driver_id,
                "driver_number": saved_result.driver_number,
                "position": saved_result.position,
                "number_of_laps": saved_result.number_of_laps,
                "points": saved_result.points,
                "dnf": saved_result.dnf,
                "dns": saved_result.dns,
                "dsq": saved_result.dsq,
                "duration": saved_result.duration,
                "gap_to_leader": saved_result.gap_to_leader,
            })

        return {
            "message": "Race results loaded successfully",
            "count": len(saved_results),
            "results": saved_results
        }

    @staticmethod
    def get_laps(session_key: int):
        return OpenF1Client.get_laps(session_key)

    @staticmethod
    def get_car_data(session_key: int, driver_number: int):
        return OpenF1Client.get_car_data(
            session_key=session_key,
            driver_number=driver_number
        )

    @staticmethod
    def get_stints(session_key: int):
        return OpenF1Client.get_stints(session_key)

    @staticmethod
    def get_location(session_key: int, driver_number: int | None = None):
        return OpenF1Client.get_location(
            session_key=session_key,
            driver_number=driver_number
        )

    @staticmethod
    def get_sessions(year=None):
        return OpenF1Client.get_sessions(year=year)

    @staticmethod
    def get_drivers(session_key="latest"):
        return OpenF1Client.get_drivers(session_key=session_key)



