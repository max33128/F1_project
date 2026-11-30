import {useEffect, useState} from "react"

import {getDriverStandings}
    from "../api/standingsApi"

import {Link} from "react-router-dom"


function Standings() {

    const [standings, setStandings] = useState([])

    useEffect(() => {
        loadStandings()
    }, [])


    async function loadStandings() {

        try {

            const data =
                await getDriverStandings()

            setStandings(data)

        } catch (error) {
            console.error(error)
        }
    }


    return (
        <div className="standings-page">

            <h1 className="page-title">
                DRIVER STANDINGS
            </h1>

            <div className="standings-table">

                <div className="table-header">

                    <span>POS</span>
                    <span>DRIVER</span>
                    <span>TEAM</span>
                    <span>POINTS</span>
                    <span>WINS</span>

                </div>


                {standings.map((driver, index) => (

                    <div
                        key={driver.driver_id}
                        className={`table-row team-${driver.team_name
                            .toLowerCase()
                            .replace(/\s/g, "-")}`}
                    >

            <span>
              {index + 1}
            </span>

                        <div className="driver-cell">

                            <img
                                src={driver.headshot_url}
                                alt={driver.full_name}
                                className="driver-image"
                            />

                            <Link
                                to={`/drivers/${driver.driver_id}`}
                                className="driver-link"
                            >
                                {driver.full_name}
                            </Link>

                        </div>

                        <span>
              {driver.team_name}
            </span>

                        <span>
              {driver.total_points}
            </span>

                        <span>
              {driver.wins}
            </span>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Standings