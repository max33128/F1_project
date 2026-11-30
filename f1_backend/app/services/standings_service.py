from sqlalchemy.orm import Session

from app.models.driver import Driver
from app.models.race_result import RaceResult


class StandingsService:

    @staticmethod
    def get_driver_standings(db: Session):
        drivers = db.query(Driver).all()

        standings = []

        for driver in drivers:
            results = db.query(RaceResult).filter(
                RaceResult.driver_number == driver.driver_number
            ).all()

            if not results:
                continue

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
                average_finish = sum(finished_positions) / len(finished_positions)

            standings.append({
                "driver_id": driver.id,
                "driver_number": driver.driver_number,
                "full_name": driver.full_name,
                "name_acronym": driver.name_acronym,
                "team_name": driver.team_name,
                "headshot_url": driver.headshot_url,
                "total_points": total_points,
                "wins": wins,
                "podiums": podiums,
                "dnf_count": dnf_count,
                "average_finish": average_finish,
            })

        standings.sort(
            key=lambda item: item["total_points"],
            reverse=True
        )

        return standings

    @staticmethod
    def get_constructor_standings(db: Session):

        drivers = db.query(Driver).all()

        teams = {}

        for driver in drivers:

            if not driver.team_name:
                continue

            results = db.query(RaceResult).filter(
                RaceResult.driver_number == driver.driver_number
            ).all()

            total_points = sum(
                result.points or 0
                for result in results
            )

            if driver.team_name not in teams:
                teams[driver.team_name] = {
                    "team_name": driver.team_name,
                    "total_points": 0,
                    "drivers": []
                }

            teams[driver.team_name]["total_points"] += total_points

            teams[driver.team_name]["drivers"].append(
                driver.full_name
            )

        standings = list(teams.values())

        standings.sort(
            key=lambda item: item["total_points"],
            reverse=True
        )

        return standings