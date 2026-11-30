import { Link } from "react-router-dom"


function ResultsTable({
  results,
  getDriverByNumber,
  getPodiumClass,
  fastestDriver
}) {
  return (
    <div className="standings-table">
      <div className="table-header">
        <span>POS</span>
        <span>DRIVER</span>
        <span>LAPS</span>
        <span>POINTS</span>
        <span>GAP</span>
      </div>

      {results.map((result) => {
        const driver = getDriverByNumber(result.driver_number)

        return (
          <div
            key={result.driver_number}
            className={`table-row team-${driver?.team_name
              ?.toLowerCase()
              .replace(/\s/g, "-")} ${getPodiumClass(result.position)}`}
          >
            <span>
              {result.position || "DNF"}
            </span>

            <Link
              to={driver ? `/drivers/${driver.id}` : "#"}
              className="driver-cell"
            >
              <img
                src={driver?.headshot_url}
                alt={driver?.full_name || `Driver ${result.driver_number}`}
                className="driver-image"
              />

              <span>
                {driver?.full_name || `#${result.driver_number}`}

                {fastestDriver === result.driver_number && (
                  <span className="fastest-lap-badge">
                    ⚡ FASTEST LAP
                  </span>
                )}
              </span>
            </Link>

            <span>
              {result.number_of_laps}
            </span>

            <span>
              {result.points}
            </span>

            <span>
              {result.gap_to_leader || "-"}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default ResultsTable