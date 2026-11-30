import axios from "axios"

const API_URL = "http://127.0.0.1:8000"

export async function getTeamById(teamId) {
  const response = await axios.get(
    `${API_URL}/paddock/teams/${teamId}`
  )

  return response.data
}

export async function getTeamDrivers(teamId) {
  const response = await axios.get(
    `${API_URL}/paddock/teams/${teamId}/drivers`
  )

  return response.data
}