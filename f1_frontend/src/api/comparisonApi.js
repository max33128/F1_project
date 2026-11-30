import axios from "axios"

const API_URL = "http://127.0.0.1:8000"

export async function compareDriverStatistics(driver1Id, driver2Id) {
  const response = await axios.get(
    `${API_URL}/comparison/statistics`,
    {
      params: {
        driver1_id: driver1Id,
        driver2_id: driver2Id
      }
    }
  )

  return response.data
}