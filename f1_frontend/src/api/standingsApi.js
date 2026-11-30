import axios from "axios"

const API_URL = "http://127.0.0.1:8000"


export async function getDriverStandings() {

  const response = await axios.get(
    `${API_URL}/standings/drivers`
  )

  return response.data
}