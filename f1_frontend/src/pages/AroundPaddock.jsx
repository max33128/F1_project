import {useEffect, useState} from "react"

import {Link} from "react-router-dom"

import {
    getTeams,
    getDrivers
} from "../api/paddockApi"


function AroundPaddock() {

    const [teams, setTeams] = useState([])
    const [drivers, setDrivers] = useState([])

    useEffect(() => {
        loadData()
    }, [])


    async function loadData() {

        try {

            const teamsData = await getTeams()
            const driversData = await getDrivers()

            setTeams(teamsData)
            setDrivers(driversData)

        } catch (error) {
            console.error(error)
        }
    }


    return (
        <div className="paddock-page">

            <h1 className="page-title">
                AROUND THE PADDOCK
            </h1>

            <section>

                <h2 className="section-title">
                    TEAMS
                </h2>

                <div className="teams-grid">

                    {teams.map((team) => (

                        <Link
                            key={team.id}
                            to={`/paddock/teams/${team.id}`}
                            className="team-card"
                        >

                            <div
                                className="team-color"
                                style={{
                                    background: team.color
                                }}
                            />

                            <h2>
                                {team.short_name}
                            </h2>

                            <p>
                                {team.base}
                            </p>

                            <span>
                Team Principal:
                                {" "}
                                {team.team_principal}
              </span>

                        </Link>

                    ))}

                </div>

            </section>


            <section className="drivers-section">

                <h2 className="section-title">
                    CURRENT DRIVERS
                </h2>

                <div className="drivers-grid">

                    {drivers.map((driver) => (

                        <Link
                            key={driver.id}
                            to={`/drivers/${driver.id}`}
                            className="driver-card"
                        >

                            <div className="driver-number">
                                #{driver.number}
                            </div>

                            <h2>
                                {driver.full_name}
                            </h2>

                            <p>
                                {driver.country}
                            </p>

                            <span>
                Wins:
                                {" "}
                                {driver.wins}
              </span>

                        </Link>

                    ))}

                </div>

            </section>

        </div>
    )
}

export default AroundPaddock