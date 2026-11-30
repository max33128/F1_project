import axios from "axios"

const API_URL = "http://127.0.0.1:8000"

export async function getSessionResult(sessionKey) {
  const response = await axios.get(
    `${API_URL}/openf1/session-result`,
    {
      params: {
        session_key: sessionKey
      }
    }
  )

  return response.data
}