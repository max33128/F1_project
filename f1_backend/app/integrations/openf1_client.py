import requests


class OpenF1Client:
    BASE_URL = "https://api.openf1.org/v1"

    @staticmethod
    def get_drivers(session_key="latest"):
        url = f"{OpenF1Client.BASE_URL}/drivers"
        response = requests.get(url, params={"session_key": session_key}, timeout=10)
        response.raise_for_status()
        return response.json()




    @staticmethod
    def get_session_result(session_key="latest"):
        url = f"{OpenF1Client.BASE_URL}/session_result"
        response = requests.get(url, params={"session_key": session_key}, timeout=10)
        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_laps(session_key: int):
        url = f"{OpenF1Client.BASE_URL}/laps"

        response = requests.get(
            url,
            params={"session_key": session_key},
            timeout=10
        )

        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_car_data(session_key: int, driver_number: int):
        url = f"{OpenF1Client.BASE_URL}/car_data"

        response = requests.get(
            url,
            params={
                "session_key": session_key,
                "driver_number": driver_number
            },
            timeout=10
        )

        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_stints(session_key: int):
        url = f"{OpenF1Client.BASE_URL}/stints"

        response = requests.get(
            url,
            params={
                "session_key": session_key
            },
            timeout=10
        )

        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_location(session_key: int, driver_number: int | None = None):
        url = f"{OpenF1Client.BASE_URL}/location"

        params = {
            "session_key": session_key
        }

        if driver_number is not None:
            params["driver_number"] = driver_number

        response = requests.get(
            url,
            params=params,
            timeout=10
        )

        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_sessions(year=None):
        url = f"{OpenF1Client.BASE_URL}/sessions"

        params = {}

        if year is not None:
            params["year"] = year

        response = requests.get(
            url,
            params=params,
            timeout=10
        )

        response.raise_for_status()

        return response.json()


