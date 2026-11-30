const API_BASE_URL = "http://localhost:8000"

export async function predictLapTime(payload) {
  const response = await fetch(`${API_BASE_URL}/ml/predict-lap-time`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to predict lap time")
  }

  return data
}

export async function trainLapTimeModel(sessionKey) {
  const response = await fetch(
    `${API_BASE_URL}/ml/train-lap-time?session_key=${sessionKey}`,
    {
      method: "POST",
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to train lap time model")
  }

  return data
}

export async function getFeatureImportance() {
  const response = await fetch(`${API_BASE_URL}/ml/feature-importance`)

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load feature importance")
  }

  return data
}