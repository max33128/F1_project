import json
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"


class PaddockService:

    @staticmethod
    def get_current_teams():
        file_path = DATA_DIR / "current_teams.json"

        with open(file_path, "r", encoding="utf-8") as file:
            return json.load(file)

    @staticmethod
    def get_current_drivers():
        file_path = DATA_DIR / "current_drivers.json"

        with open(file_path, "r", encoding="utf-8") as file:
            return json.load(file)

    @staticmethod
    def get_team_by_id(team_id: str):
        teams = PaddockService.get_current_teams()

        for team in teams:
            if team["id"] == team_id:
                return team

        return None

    @staticmethod
    def get_driver_by_id(driver_id: str):
        drivers = PaddockService.get_current_drivers()

        for driver in drivers:
            if driver["id"] == driver_id:
                return driver

        return None

    @staticmethod
    def get_drivers_by_team_id(team_id: str):
        drivers = PaddockService.get_current_drivers()

        return [
            driver for driver in drivers
            if driver["team"] == team_id
        ]

    