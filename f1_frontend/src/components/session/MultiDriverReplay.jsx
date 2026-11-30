import {memo} from "react"

function MultiDriverReplay({
  results,
  multiTrackDrivers,
  setMultiTrackDrivers,
  multiTrackData,
  multiTrackIndex,
  handleLoadMultiTrackMap,
  setIsMultiPlaying,
  getDriverByNumber,
  getTeamColor,
  getDriverProgress,
  getMultiTrackViewBox,
  isMultiTrackLoading,
  trackError
}) {
  return (
    <div className="telemetry-section">
      <h2>MULTI DRIVER REPLAY</h2>

      <p className="multi-driver-limit">
        Select up to 5 drivers
      </p>

      <div className="multi-driver-list">
        {results.map((result) => {
          const driver = getDriverByNumber(result.driver_number)

          const isSelected =
            multiTrackDrivers.includes(String(result.driver_number))

          return (
            <label
              key={result.driver_number}
              className={`multi-driver-item ${
                isSelected ? "selected-driver" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                disabled={isMultiTrackLoading}
                onChange={(event) => {
                  if (
                    event.target.checked &&
                    multiTrackDrivers.length >= 5
                  ) {
                    return
                  }

                  if (event.target.checked) {
                    setMultiTrackDrivers([
                      ...multiTrackDrivers,
                      String(result.driver_number)
                    ])
                  } else {
                    setMultiTrackDrivers(
                      multiTrackDrivers.filter(
                        (driverNumber) =>
                          driverNumber !== String(result.driver_number)
                      )
                    )
                  }
                }}
              />

              <span>
                {driver?.full_name || `#${result.driver_number}`}
              </span>
            </label>
          )
        })}
      </div>

      <div className="telemetry-controls">
        <button
          onClick={handleLoadMultiTrackMap}
          disabled={
            multiTrackDrivers.length === 0 ||
            isMultiTrackLoading
          }
        >
          {isMultiTrackLoading ? "LOADING..." : "LOAD REPLAY"}
        </button>

        <button
          onClick={() => setIsMultiPlaying(true)}
          disabled={
            multiTrackData.length === 0 ||
            isMultiTrackLoading
          }
        >
          PLAY REPLAY
        </button>
      </div>

      {trackError && (
        <p className="error-message">
          {trackError}
        </p>
      )}

      {multiTrackData.length > 0 && (
        <div className="live-timing-panel">
          {multiTrackData.map((driverData) => {
            const driver = getDriverByNumber(driverData.driverNumber)

            return (
              <div
                key={driverData.driverNumber}
                className="live-timing-row"
                style={{
                  borderLeft: `5px solid ${getTeamColor(
                    driverData.driverNumber
                  )}`
                }}
              >
                <span>
                  {driver?.name_acronym || driverData.driverNumber}
                </span>

                <strong>
                  {getDriverProgress(driverData)}%
                </strong>
              </div>
            )
          })}
        </div>
      )}

      <div className="track-map">
        {multiTrackData.length > 0 ? (
          <svg viewBox={getMultiTrackViewBox}>
            {multiTrackData.map((driverData) => {
              const currentPoint =
                driverData.points[multiTrackIndex]

              return (
                <g key={driverData.driverNumber}>
                  <polyline
                    points={driverData.points
                      .map((point) => `${point.x},${-point.y}`)
                      .join(" ")}
                    fill="none"
                    stroke={getTeamColor(driverData.driverNumber)}
                    strokeWidth="90"
                    opacity="0.35"
                  />

                  {currentPoint && (
                    <circle
                      cx={currentPoint.x}
                      cy={-currentPoint.y}
                      r="180"
                      fill={getTeamColor(driverData.driverNumber)}
                    />
                  )}
                </g>
              )
            })}
          </svg>
        ) : (
          <p>Select drivers to load replay.</p>
        )}
      </div>
    </div>
  )
}


export default memo(MultiDriverReplay)