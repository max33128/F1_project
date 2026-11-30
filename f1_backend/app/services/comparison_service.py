from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.repositories.driver_repository import DriverRepository
from app.models.race_result import RaceResult


class ComparisonService:

    @staticmethod
    def _get_driver_stats(db: Session, driver):
        results = db.query(RaceResult).filter(
            RaceResult.driver_number == driver.driver_number
        ).all()

        total_races = len(results)
        total_points = sum(result.points or 0 for result in results)
        wins = sum(1 for result in results if result.position == 1)
        podiums = sum(
            1 for result in results
            if result.position is not None and result.position <= 3
        )
        dnf_count = sum(1 for result in results if result.dnf)

        finished_positions = [
            result.position for result in results
            if result.position is not None
        ]

        average_finish = None
        if finished_positions:
            average_finish = round(
                sum(finished_positions) / len(finished_positions),
                2
            )

        points_per_race = 0
        if total_races > 0:
            points_per_race = round(total_points / total_races, 2)

        return {
            "driver_id": driver.id,
            "full_name": driver.full_name,
            "driver_number": driver.driver_number,
            "team_name": driver.team_name,
            "name_acronym": driver.name_acronym,
            "headshot_url": driver.headshot_url,
            "total_races": total_races,
            "total_points": total_points,
            "wins": wins,
            "podiums": podiums,
            "dnf_count": dnf_count,
            "average_finish": average_finish,
            "points_per_race": points_per_race
        }

    @staticmethod
    def compare_drivers(db: Session, driver1_id: int, driver2_id: int):
        driver1 = DriverRepository.get_by_id(db, driver1_id)
        driver2 = DriverRepository.get_by_id(db, driver2_id)

        if driver1 is None:
            raise HTTPException(status_code=404, detail="Driver 1 not found")

        if driver2 is None:
            raise HTTPException(status_code=404, detail="Driver 2 not found")

        return {
            "driver_1": {
                "id": driver1.id,
                "full_name": driver1.full_name,
                "driver_number": driver1.driver_number,
                "team_name": driver1.team_name,
                "name_acronym": driver1.name_acronym,
                "headshot_url": driver1.headshot_url
            },
            "driver_2": {
                "id": driver2.id,
                "full_name": driver2.full_name,
                "driver_number": driver2.driver_number,
                "team_name": driver2.team_name,
                "name_acronym": driver2.name_acronym,
                "headshot_url": driver2.headshot_url
            },
            "comparison": {
                "same_team": driver1.team_name == driver2.team_name,
                "ready_for_statistics": True
            }
        }

    @staticmethod
    def compare_driver_statistics(db: Session, driver1_id: int, driver2_id: int):
        driver1 = DriverRepository.get_by_id(db, driver1_id)
        driver2 = DriverRepository.get_by_id(db, driver2_id)

        if driver1 is None:
            raise HTTPException(status_code=404, detail="Driver 1 not found")

        if driver2 is None:
            raise HTTPException(status_code=404, detail="Driver 2 not found")

        stats1 = ComparisonService._get_driver_stats(db, driver1)
        stats2 = ComparisonService._get_driver_stats(db, driver2)

        return {
            "driver_1": stats1,
            "driver_2": stats2,
            "head_to_head": {
                "points_difference": stats1["total_points"] - stats2["total_points"],
                "wins_difference": stats1["wins"] - stats2["wins"],
                "podiums_difference": stats1["podiums"] - stats2["podiums"],
                "dnf_difference": stats1["dnf_count"] - stats2["dnf_count"],
                "better_average_finish": (
                    stats1["full_name"]
                    if stats1["average_finish"] is not None
                    and stats2["average_finish"] is not None
                    and stats1["average_finish"] < stats2["average_finish"]
                    else stats2["full_name"]
                )
            }
        }