import axios from "axios"

const API_URL = "http://127.0.0.1:8000"

export async function getDriverLocation(sessionKey, driverNumber) {
  const response = await axios.get(
    `${API_URL}/openf1/location`,
    {
      params: {
        session_key: sessionKey,
        driver_number: driverNumber
      }
    }
  )

  return response.data
}