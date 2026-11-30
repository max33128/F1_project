import {useEffect, useState} from "react"

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts"

import {getDriversFromDb} from "../api/driversApi"
import {compareDriverStatistics} from "../api/comparisonApi"


function DriverComparison() {
    const [driver1Id, setDriver1Id] = useState("")
    const [driver2Id, setDriver2Id] = useState("")
    const [comparison, setComparison] = useState(null)
    const [drivers, setDrivers] = useState([])

    useEffect(() => {
        async function loadDrivers() {
            try {
                const data = await getDriversFromDb()
                setDrivers(data)
            } catch (error) {
                console.error(error)
            }
        }

        loadDrivers()
    }, [])

    async function handleCompare() {
        if (!driver1Id || !driver2Id) {
            return
        }

        try {
            const data = await compareDriverStatistics(
                driver1Id,
                driver2Id
            )

            setComparison(data)
        } catch (error) {
            console.error(error)
        }
    }

    const chartData = comparison
        ? [
            {
                name: "Points",
                driver1: comparison.driver_1.total_points,
                driver2: comparison.driver_2.total_points
            },
            {
                name: "Wins",
                driver1: comparison.driver_1.wins,
                driver2: comparison.driver_2.wins
            },
            {
                name: "Podiums",
                driver1: comparison.driver_1.podiums,
                driver2: comparison.driver_2.podiums
            }
        ]
        : []

    return (
        <div className="comparison-page">
            <h1 className="page-title">
                DRIVER COMPARISON
            </h1>

            <div className="comparison-controls">
                <select
                    value={driver1Id}
                    onChange={(event) => setDriver1Id(event.target.value)}
                >
                    <option value="">
                        Select driver 1
                    </option>

                    {drivers.map((driver) => (
                        <option
                            key={driver.id}
                            value={driver.id}
                        >
                            {driver.full_name}
                        </option>
                    ))}
                </select>

                <select
                    value={driver2Id}
                    onChange={(event) => setDriver2Id(event.target.value)}
                >
                    <option value="">
                        Select driver 2
                    </option>

                    {drivers.map((driver) => (
                        <option
                            key={driver.id}
                            value={driver.id}
                        >
                            {driver.full_name}
                        </option>
                    ))}
                </select>

                <button onClick={handleCompare}>
                    COMPARE
                </button>
            </div>

            {comparison && (
                <>
                    <div className="comparison-grid">
                        <div
                            className={`comparison-card team-${comparison.driver_1.team_name
                                .toLowerCase()
                                .replace(/\s/g, "-")}`}
                        >
                            <img
                                src={comparison.driver_1.headshot_url}
                                alt={comparison.driver_1.full_name}
                                className="comparison-driver-image"
                            />

                            <h2>
                                {comparison.driver_1.full_name}
                            </h2>

                            <p>
                                Points: {comparison.driver_1.total_points}
                            </p>

                            <p>
                                Wins: {comparison.driver_1.wins}
                            </p>

                            <p>
                                Podiums: {comparison.driver_1.podiums}
                            </p>

                            <p>
                                Average Finish: {comparison.driver_1.average_finish}
                            </p>
                        </div>

                        <div
                            className={`comparison-card team-${comparison.driver_1.team_name
                                .toLowerCase()
                                .replace(/\s/g, "-")}`}
                        >
                            <img
                                src={comparison.driver_2.headshot_url}
                                alt={comparison.driver_2.full_name}
                                className="comparison-driver-image"
                            />

                            <h2>
                                {comparison.driver_2.full_name}
                            </h2>

                            <p>
                                Points: {comparison.driver_2.total_points}
                            </p>

                            <p>
                                Wins: {comparison.driver_2.wins}
                            </p>

                            <p>
                                Podiums: {comparison.driver_2.podiums}
                            </p>

                            <p>
                                Average Finish: {comparison.driver_2.average_finish}
                            </p>
                        </div>
                    </div>


                    <div className="head-to-head-card">
                        <h2>HEAD TO HEAD</h2>

                        <div className="head-to-head-grid">
                            <div>
                                <span>Points Diff</span>
                                <h3>{comparison.head_to_head.points_difference}</h3>
                            </div>

                            <div>
                                <span>Wins Diff</span>
                                <h3>{comparison.head_to_head.wins_difference}</h3>
                            </div>

                            <div>
                                <span>Podiums Diff</span>
                                <h3>{comparison.head_to_head.podiums_difference}</h3>
                            </div>

                            <div>
                                <span>Better Avg Finish</span>
                                <h3>{comparison.head_to_head.better_average_finish}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="comparison-chart">
                        <ResponsiveContainer
                            width="100%"
                            height={400}
                        >
                            <BarChart data={chartData}>
                                <XAxis dataKey="name"/>
                                <YAxis/>
                                <Tooltip/>

                                <Bar
                                    dataKey="driver1"
                                    fill="#7b00ff"
                                    name={comparison.driver_1.full_name}
                                />

                                <Bar
                                    dataKey="driver2"
                                    fill="#00d2be"
                                    name={comparison.driver_2.full_name}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </>
            )}
        </div>
    )
}

export default DriverComparison