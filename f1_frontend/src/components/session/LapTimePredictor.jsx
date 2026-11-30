import { useEffect, useState } from "react"

import { predictLapTime } from "../../api/mlApi"

function LapTimePredictor({ sessionKey }) {
  const [sessions, setSessions] = useState([])
  const [sessionDrivers, setSessionDrivers] = useState([])

  const [selectedSessionKey, setSelectedSessionKey] = useState(
    sessionKey ? String(sessionKey) : ""
  )

  const [driverNumber, setDriverNumber] = useState("")
  const [compound, setCompound] = useState("MEDIUM")
  const [lapNumber, setLapNumber] = useState(15)
  const [tyreAge, setTyreAge] = useState(8)

  const [prediction, setPrediction] = useState(null)
  const [metrics, setMetrics] = useState(null)
  const [inputFeatures, setInputFeatures] = useState(null)

  const [loading, setLoading] = useState(false)
  const [sessionsLoading, setSessionsLoading] = useState(false)
  const [driversLoading, setDriversLoading] = useState(false)

  useEffect(() => {
    if (sessionKey) {
      setSelectedSessionKey(String(sessionKey))
    }
  }, [sessionKey])

  useEffect(() => {
    async function loadSessions() {
      try {
        setSessionsLoading(true)

        const response = await fetch(
          "http://127.0.0.1:8000/openf1/sessions?year=2024"
        )

        if (!response.ok) {
          throw new Error("Failed to load sessions")
        }

        const data = await response.json()

        const raceSessions = data
          .filter((session) => session.session_type === "Race")
          .sort(
            (a, b) =>
              new Date(a.date_start) - new Date(b.date_start)
          )

        setSessions(raceSessions)
      } catch (error) {
        console.error("Failed to load sessions:", error)
        setSessions([])
      } finally {
        setSessionsLoading(false)
      }
    }

    loadSessions()
  }, [])

  useEffect(() => {
    async function loadDrivers() {
      if (!selectedSessionKey) {
        setSessionDrivers([])
        setDriverNumber("")
        return
      }

      try {
        setDriversLoading(true)
        setSessionDrivers([])
        setDriverNumber("")

        const response = await fetch(
          `http://127.0.0.1:8000/openf1/drivers?session_key=${selectedSessionKey}`
        )

        if (!response.ok) {
          throw new Error("Failed to load drivers")
        }

        const data = await response.json()

        const sortedDrivers = data.sort((a, b) => {
          const nameA = a.full_name || a.broadcast_name || ""
          const nameB = b.full_name || b.broadcast_name || ""

          return nameA.localeCompare(nameB)
        })

        setSessionDrivers(sortedDrivers)
      } catch (error) {
        console.error("Failed to load drivers:", error)
        setSessionDrivers([])
      } finally {
        setDriversLoading(false)
      }
    }

    loadDrivers()
  }, [selectedSessionKey])

  async function handlePredict() {
    if (!selectedSessionKey || !driverNumber) return

    try {
      setLoading(true)
      setPrediction(null)
      setMetrics(null)
      setInputFeatures(null)

      const response = await predictLapTime({
        session_key: Number(selectedSessionKey),
        driver_number: Number(driverNumber),
        lap_number: Number(lapNumber),
        stint_number: 1,
        tyre_age: Number(tyreAge),
        compound,
      })

      setPrediction(response.result.predicted_lap_time)
      setMetrics(response.result.model_metrics)
      setInputFeatures(response.result.input_features)
    } catch (error) {
      console.error("Prediction failed:", error)
      alert(error.message || "Prediction failed")
    } finally {
      setLoading(false)
    }
  }

  function formatLapTime(seconds) {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = (seconds % 60).toFixed(3)

    return `${minutes}:${remainingSeconds.padStart(6, "0")}`
  }

  function getSessionTitle(session) {
    const location =
      session.location ||
      session.circuit_short_name ||
      "Unknown track"

    const country = session.country_name
      ? `, ${session.country_name}`
      : ""

    const sessionName = session.session_name || "Race"

    return `${location}${country} — ${sessionName}`
  }

  return (
    <div className="telemetry-section ai-predictor-section">
      <h2 className="section-title">AI LAP TIME PREDICTOR</h2>

      <div className="predictor-dashboard">
        <div className="predictor-form-card">
          <span className="analytics-badge">PRE-LAP REGRESSION</span>

          <h3>Prediction Inputs</h3>

          <p>
            Select a track, driver, tyre compound and lap context. The model
            estimates lap time using track baseline, tyre degradation, fuel load
            and session-based features.
          </p>

          <div className="predictor-grid">
            <div className="predictor-field predictor-field-wide">
              <label>Track / Grand Prix</label>

              <select
                value={selectedSessionKey}
                onChange={(event) =>
                  setSelectedSessionKey(event.target.value)
                }
                disabled={sessionsLoading}
              >
                <option value="">
                  {sessionsLoading ? "Loading tracks..." : "Select track"}
                </option>

                {sessions.map((session) => (
                  <option
                    key={session.session_key}
                    value={session.session_key}
                  >
                    {getSessionTitle(session)}
                  </option>
                ))}
              </select>
            </div>

            <div className="predictor-field predictor-field-wide">
              <label>Driver</label>

              <select
                value={driverNumber}
                onChange={(event) =>
                  setDriverNumber(event.target.value)
                }
                disabled={!selectedSessionKey || driversLoading}
              >
                <option value="">
                  {driversLoading
                    ? "Loading drivers..."
                    : "Select driver"}
                </option>

                {sessionDrivers.map((driver) => (
                  <option
                    key={driver.driver_number}
                    value={driver.driver_number}
                  >
                    {driver.full_name ||
                      driver.broadcast_name ||
                      `#${driver.driver_number}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="predictor-field">
              <label>Compound</label>

              <select
                value={compound}
                onChange={(event) =>
                  setCompound(event.target.value)
                }
              >
                <option value="SOFT">SOFT</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
                <option value="INTERMEDIATE">INTERMEDIATE</option>
                <option value="WET">WET</option>
              </select>
            </div>

            <div className="predictor-field">
              <label>Lap Number</label>

              <input
                type="number"
                min="1"
                value={lapNumber}
                onChange={(event) =>
                  setLapNumber(event.target.value)
                }
              />
            </div>

            <div className="predictor-field">
              <label>Tyre Age</label>

              <input
                type="number"
                min="0"
                value={tyreAge}
                onChange={(event) =>
                  setTyreAge(event.target.value)
                }
              />
            </div>
          </div>

          <button
            className="predictor-button"
            onClick={handlePredict}
            disabled={
              !selectedSessionKey ||
              !driverNumber ||
              loading ||
              driversLoading
            }
          >
            {loading
              ? "GENERATING PREDICTION..."
              : "GENERATE PREDICTION"}
          </button>
        </div>

        <div className="prediction-result-card">
          <span className="analytics-badge">MODEL OUTPUT</span>

          <h3>Predicted Lap Time</h3>

          {prediction !== null ? (
            <>
              <div className="prediction-main-time">
                {formatLapTime(prediction)}
              </div>

              <div className="prediction-raw-time">
                {prediction.toFixed(3)} seconds
              </div>

              {inputFeatures && (
                <div className="prediction-metric-grid">
                  <div>
                    <span>Track baseline</span>
                    <strong>
                      {Number(
                        inputFeatures.session_lap_baseline
                      ).toFixed(3)}
                    </strong>
                  </div>

                  <div>
                    <span>Fuel load</span>
                    <strong>{inputFeatures.fuel_load}</strong>
                  </div>

                  <div>
                    <span>Tyre degradation</span>
                    <strong>{inputFeatures.tyre_degradation}</strong>
                  </div>
                </div>
              )}

              {metrics && (
                <div className="prediction-metric-grid">
                  <div>
                    <span>MAE</span>
                    <strong>{metrics.mae}</strong>
                  </div>

                  <div>
                    <span>RMSE</span>
                    <strong>{metrics.rmse}</strong>
                  </div>

                  <div>
                    <span>R²</span>
                    <strong>{metrics.r2}</strong>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="prediction-placeholder">
              Run a prediction to display model output and evaluation metrics.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LapTimePredictor