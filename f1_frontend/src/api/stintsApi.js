import axios from "axios"

const API_URL = "http://127.0.0.1:8000"

export async function getSessionStints(sessionKey) {
  const response = await axios.get(
    `${API_URL}/openf1/stints`,
    {
      params: {
        session_key: sessionKey
      }
    }
  )

  return response.data
}