import {useEffect, useState} from "react"
import {useParams} from "react-router-dom"

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts"

import {getDriverById} from "../api/driverProfileApi"
import {getDriverStatistics} from "../api/driverStatsApi"
import {getDriverRaceHistory} from "../api/driverHistoryApi"


function DriverProfile() {
    const {driverId} = useParams()

    const [driver, setDriver] = useState(null)
    const [statistics, setStatistics] = useState(null)
    const [history, setHistory] = useState([])

    useEffect(() => {
        async function loadDriver() {
            try {
                const data = await getDriverById(driverId)
                const stats = await getDriverStatistics(driverId)
                const historyData = await getDriverRaceHistory(driverId)

                setDriver(data)
                setStatistics(stats)
                setHistory(historyData)
            } catch (error) {
                console.error(error)
            }
        }

        loadDriver()
    }, [driverId])

    if (!driver) {
        return (
            <div className="driver-profile-page">
                Loading driver...
            </div>
        )
    }

    return (
        <div className="driver-profile-page">
            <div
                className={`driver-profile-hero team-${driver.team_name
                    .toLowerCase()
                    .replace(/\s/g, "-")}`}
            >
                <img
                    src={driver.headshot_url}
                    alt={driver.full_name}
                    className="driver-profile-image"
                />

                <div>
                    <p className="driver-profile-number">
                        #{driver.driver_number}
                    </p>

                    <h1>
                        {driver.full_name}
                    </h1>

                    <p className="driver-profile-team">
                        {driver.team_name}
                    </p>

                    <p className="driver-profile-country">
                        {driver.country_code}
                    </p>
                </div>
            </div>

            {statistics && (
                <>
                    <div className="driver-stats-grid">
                        <div className="driver-stat-card">
                            <span>POINTS</span>
                            <h2>{statistics.total_points}</h2>
                        </div>

                        <div className="driver-stat-card">
                            <span>WINS</span>
                            <h2>{statistics.wins}</h2>
                        </div>

                        <div className="driver-stat-card">
                            <span>PODIUMS</span>
                            <h2>{statistics.podiums}</h2>
                        </div>

                        <div className="driver-stat-card">
                            <span>AVG FINISH</span>
                            <h2>{statistics.average_finish}</h2>
                        </div>

                        <div className="driver-stat-card">
                            <span>DNF</span>
                            <h2>{statistics.dnf_count}</h2>
                        </div>

                        <div className="driver-stat-card">
                            <span>PTS/RACE</span>
                            <h2>{statistics.points_per_race}</h2>
                        </div>
                    </div>

                    <div className="driver-history-chart">
                        <h2>
                            PERFORMANCE HISTORY
                        </h2>

                        <ResponsiveContainer
                            width="100%"
                            height={400}
                        >
                            <LineChart data={history}>
                                <XAxis dataKey="race_name"/>
                                <YAxis reversed/>
                                <Tooltip/>

                                <Line
                                    type="monotone"
                                    dataKey="position"
                                    stroke="#7b00ff"
                                    strokeWidth={4}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </>
            )}
        </div>
    )
}

export default DriverProfile