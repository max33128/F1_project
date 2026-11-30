import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"


function TelemetryViewer({
  results,
  selectedDriver,
  setSelectedDriver,
  telemetry,
  handleLoadTelemetry,
  getDriverByNumber
}) {
  return (
    <div className="telemetry-section">
      <h2>TELEMETRY VIEWER</h2>

      <div className="telemetry-controls">
        <select
          value={selectedDriver}
          onChange={(event) => setSelectedDriver(event.target.value)}
        >
          <option value="">Select driver</option>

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

        <button onClick={handleLoadTelemetry}>
          LOAD TELEMETRY
        </button>
      </div>

      {telemetry.length > 0 && (
        <div className="telemetry-chart">
          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={telemetry}>
              <XAxis dataKey="index" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="speed"
                stroke="#7b00ff"
                strokeWidth={3}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="throttle"
                stroke="#00d2be"
                strokeWidth={2}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="brake"
                stroke="#ff2800"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export default TelemetryViewer