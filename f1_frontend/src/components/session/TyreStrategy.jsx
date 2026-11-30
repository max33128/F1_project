function TyreStrategy({
  stints,
  getDriverByNumber
}) {
  return (
    <div className="telemetry-section">
      <h2>TYRE STRATEGY</h2>

      <div className="tyre-strategy-grid">
        {stints.map((stint, index) => {
          const driver = getDriverByNumber(stint.driver_number)

          return (
            <div
              key={`${stint.driver_number}-${stint.stint_number}-${index}`}
              className={`tyre-card tyre-${stint.compound.toLowerCase()}`}
            >
              <h3>
                {driver?.full_name || `#${stint.driver_number}`}
              </h3>

              <p>
                Stint {stint.stint_number}
              </p>

              <span>
                {stint.compound}
              </span>

              <small>
                Laps {stint.lap_start} - {stint.lap_end}
              </small>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TyreStrategy