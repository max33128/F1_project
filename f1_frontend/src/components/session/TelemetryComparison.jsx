import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"


function TelemetryComparison({
  results,
  compareDriver1,
  setCompareDriver1,
  compareDriver2,
  setCompareDriver2,
  comparisonTelemetry,
  handleCompareTelemetry,
  getDriverByNumber
}) {
  return (
    <div className="telemetry-section">
      <h2>TELEMETRY COMPARISON</h2>

      <div className="telemetry-controls">
        <select
          value={compareDriver1}
          onChange={(event) => setCompareDriver1(event.target.value)}
        >
          <option value="">Driver A</option>

          {results.map((result) => {
            const driver = getDriverByNumber(result.driver_number)

            return (
              <option
                key={result.driver_number}
                value={result.driver_number}
              >
                {driver?.full_name || `#${result.driver_number}`}
              </option>
            )
          })}
        </select>

        <select
          value={compareDriver2}
          onChange={(event) => setCompareDriver2(event.target.value)}
        >
          <option value="">Driver B</option>

          {results.map((result) => {
            const driver = getDriverByNumber(result.driver_number)

            return (
              <option
                key={result.driver_number}
                value={result.driver_number}
              >
                {driver?.full_name || `#${result.driver_number}`}
              </option>
            )
          })}
        </select>

        <button onClick={handleCompareTelemetry}>
          COMPARE TELEMETRY
        </button>
      </div>

      {comparisonTelemetry.length > 0 && (
        <div className="telemetry-chart">
          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={comparisonTelemetry}>
              <XAxis dataKey="index" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="driver1Speed"
                stroke="#7b00ff"
                strokeWidth={3}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="driver2Speed"
                stroke="#ff8700"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export default TelemetryComparison