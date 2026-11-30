import {useEffect, useState} from "react"
import {useParams} from "react-router-dom"


import {getTeamById, getTeamDrivers} from "../api/teamProfileApi"
import {Link} from "react-router-dom"

function TeamProfile() {
    const {teamId} = useParams()
    const [team, setTeam] = useState(null)
    const [drivers, setDrivers] = useState([])

    useEffect(() => {
        async function loadTeam() {
            try {
                const data = await getTeamById(teamId)
                setTeam(data)
                const driversData = await getTeamDrivers(teamId)
                setDrivers(driversData)
            } catch (error) {
                console.error(error)
            }
        }

        loadTeam()
    }, [teamId])

    if (!team) {
        return (
            <div className="team-profile-page">
                Loading team...
            </div>
        )
    }

    return (
        <div className="team-profile-page">
            <div
                className="team-profile-hero"
                style={{borderTop: `6px solid ${team.color}`}}
            >
                <div>
                    <p className="team-profile-label">FORMULA ONE TEAM</p>

                    <h1>{team.name}</h1>

                    <p className="team-profile-base">{team.base}</p>
                </div>

                <div className="team-profile-stats">
                    <div>
                        <span>Founded</span>
                        <h2>{team.founded}</h2>
                    </div>

                    <div>
                        <span>World Titles</span>
                        <h2>{team.world_titles}</h2>
                    </div>

                    <div>
                        <span>Power Unit</span>
                        <h2>{team.power_unit}</h2>
                    </div>

                    <div>
                        <span>Team Principal</span>
                        <h2>{team.team_principal}</h2>
                    </div>
                </div>
            </div>
            <div className="team-drivers-section">
                <h2>DRIVERS</h2>

                <div className="team-drivers-grid">
                    {drivers.map((driver) => (
                        <Link
                            key={driver.id}
                            to={`/drivers/${driver.id}`}
                            className="team-driver-card"
                        >
                            <div className="driver-number">#{driver.number}</div>
                            <h3>{driver.full_name}</h3>
                            <p>{driver.country}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TeamProfile