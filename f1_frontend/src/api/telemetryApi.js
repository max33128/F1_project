import axios from "axios"

const API_URL = "http://localhost:8000"

export async function getCarData(sessionKey, driverNumber) {
  const response = await axios.get(
    `${API_URL}/openf1/car-data`,
    {
      params: {
        session_key: sessionKey,
        driver_number: driverNumber
      }
    }
  )

  return response.data
}