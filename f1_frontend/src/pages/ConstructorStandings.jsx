import { useEffect, useState } from "react"
import { getConstructorStandings } from "../api/constructorApi"

function ConstructorStandings() {
  const [constructors, setConstructors] = useState([])

  useEffect(() => {
    loadConstructors()
  }, [])

  async function loadConstructors() {
    try {
      const data = await getConstructorStandings()
      setConstructors(data)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="standings-page">
      <h1 className="page-title">
        CONSTRUCTOR STANDINGS
      </h1>

      <div className="constructor-grid">
        {constructors.map((team, index) => (
          <div
            key={team.team_name}
            className={`constructor-card team-${team.team_name
              .toLowerCase()
              .replace(/\s/g, "-")}`}
          >
            <div className="constructor-position">
              {index + 1}
            </div>

            <h2>
              {team.team_name}
            </h2>

            <p>
              {team.drivers.join(" / ")}
            </p>

            <div className="constructor-points">
              {team.total_points} PTS
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ConstructorStandings