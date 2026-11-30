import axios from "axios"

const API_URL = "http://127.0.0.1:8000"


export async function getTeams() {
  const response = await axios.get(
    `${API_URL}/paddock/teams`
  )

  return response.data
}


export async function getDrivers() {
  const response = await axios.get(
    `${API_URL}/paddock/drivers`
  )

  return response.data
}

