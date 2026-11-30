import { useEffect, useState } from "react"

import { getFeatureImportance } from "../../api/mlApi"

const FEATURE_LABELS = {
  tyre_degradation: "Tyre degradation",
  lap_number: "Lap number",
  tyre_age: "Tyre age",
  fuel_load: "Fuel load",
  driver_number: "Driver",
  compound_time_loss: "Compound impact",
  session_lap_baseline: "Track baseline",
  stint_number: "Stint",
}

const FEATURE_DESCRIPTIONS = {
  tyre_degradation: "How tyre wear affects lap pace",
  lap_number: "Race evolution and lap context",
  tyre_age: "Number of laps on the current tyre set",
  fuel_load: "Estimated fuel mass effect during the race",
  driver_number: "Driver-specific pace pattern",
  compound_time_loss: "Expected time difference between tyre compounds",
  session_lap_baseline: "Average lap pace of the selected track/session",
  stint_number: "Current race stint context",
}

const VISIBLE_FEATURES = Object.keys(FEATURE_LABELS)

function FeatureImportanceChart() {
  const [features, setFeatures] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadFeatureImportance() {
      try {
        setLoading(true)
        setError("")

        const response = await getFeatureImportance()

        const visibleFeatures = (response.features || [])
          .filter((item) => VISIBLE_FEATURES.includes(item.feature))
          .map((item) => ({
            ...item,
            label: FEATURE_LABELS[item.feature],
            description: FEATURE_DESCRIPTIONS[item.feature],
          }))
          .sort((a, b) => b.importance - a.importance)

        setFeatures(visibleFeatures)

        if (response.metrics) {
          setMetrics(response.metrics)
        }
      } catch (error) {
        console.error("Failed to load feature importance:", error)
        setError("Failed to load ML feature importance.")
      } finally {
        setLoading(false)
      }
    }

    loadFeatureImportance()
  }, [])

  const maxImportance =
    features.length > 0
      ? Math.max(...features.map((feature) => feature.importance))
      : 1

  const strongestFeature = features[0]

  function formatPercent(value) {
    if (!maxImportance) return "0%"

    return `${Math.round((value / maxImportance) * 100)}%`
  }

  function getFeatureInsight(feature) {
    if (!feature) {
      return "No model insight available yet."
    }

    if (feature.feature === "tyre_degradation") {
      return "The model identifies tyre degradation as a key factor affecting lap time. This reflects how tyre age and compound choice influence race pace over a stint."
    }

    if (feature.feature === "session_lap_baseline") {
      return "The model uses track baseline to understand that each circuit has a different normal lap time range."
    }

    if (feature.feature === "fuel_load") {
      return "Fuel load helps the model capture how the car becomes faster as the race progresses."
    }

    if (feature.feature === "lap_number") {
      return "Lap number allows the model to account for race evolution and changing conditions."
    }

    return "The model combines race context, tyre state and driver information to estimate lap performance."
  }

  if (loading) {
    return (
      <div className="ai-analytics-section">
        <h2 className="section-title">ML FEATURE IMPORTANCE</h2>

        <div className="analytics-main-card">
          <span className="analytics-badge">LOADING MODEL</span>
          <p className="prediction-placeholder">
            Loading feature importance from the trained model...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="ai-analytics-section">
        <h2 className="section-title">ML FEATURE IMPORTANCE</h2>

        <div className="analytics-main-card">
          <span className="analytics-badge">MODEL ERROR</span>
          <p className="prediction-placeholder">{error}</p>
        </div>
      </div>
    )
  }

  if (!features.length) {
    return (
      <div className="ai-analytics-section">
        <h2 className="section-title">ML FEATURE IMPORTANCE</h2>

        <div className="analytics-main-card">
          <span className="analytics-badge">NO DATA</span>
          <p className="prediction-placeholder">
            No interpretable features were found. Train the model first.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="ai-analytics-section">
      <h2 className="section-title">ML FEATURE IMPORTANCE</h2>

      <div className="analytics-grid">
        <div className="analytics-main-card">
          <span className="analytics-badge">
            RANDOM FOREST REGRESSION
          </span>

          <div className="analytics-card-header">
            <h3>Race Strategy Influence Analysis</h3>

            <p>
              The model evaluates how tyre degradation, fuel load, lap context
              and track baseline affect predicted lap performance.
            </p>
          </div>

          <div className="feature-importance-list">
            {features.map((feature) => (
              <div
                className="feature-importance-item"
                key={feature.feature}
              >
                <div className="feature-importance-header">
                  <span>{feature.label}</span>
                  <strong>{formatPercent(feature.importance)}</strong>
                </div>

                <div className="feature-importance-bar">
                  <div
                    className="feature-importance-fill"
                    style={{
                      width: formatPercent(feature.importance),
                    }}
                  />
                </div>

                <small
                  style={{
                    display: "block",
                    marginTop: "8px",
                    color: "rgba(255,255,255,0.55)",
                  }}
                >
                  {feature.description}
                </small>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-side-card">
          <div>
            <span className="analytics-badge">AI INSIGHTS</span>

            <h3>Model Understanding</h3>

            <div className="insight-item">
              <span className="insight-label">Strongest Feature</span>
              <strong>{strongestFeature.label}</strong>
            </div>

            <div className="insight-item">
              <span className="insight-label">Primary Signal</span>
              <strong>Tyre + Race Context</strong>
            </div>

            {metrics && (
              <>
                <div className="insight-item">
                  <span className="insight-label">Prediction Error</span>
                  <strong>±{metrics.mae} sec</strong>
                </div>

                <div className="insight-item">
                  <span className="insight-label">Model Accuracy</span>
                  <strong>R² {metrics.r2}</strong>
                </div>
              </>
            )}
          </div>

          <p
            style={{
              marginTop: "24px",
              color: "rgba(255,255,255,0.65)",
              lineHeight: "1.6",
              fontSize: "14px",
            }}
          >
            {getFeatureInsight(strongestFeature)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default FeatureImportanceChart