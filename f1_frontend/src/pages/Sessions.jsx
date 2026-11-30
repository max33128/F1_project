import { useState } from "react"
import { Link } from "react-router-dom"

import { getSessionsByYear } from "../api/sessionsApi"


function Sessions() {
  const [year, setYear] = useState("2025")
  const [sessions, setSessions] = useState([])

  function getFlag(countryName) {
    const flags = {
      Bahrain: "🇧🇭",
      "Saudi Arabia": "🇸🇦",
      Australia: "🇦🇺",
      Japan: "🇯🇵",
      China: "🇨🇳",
      Miami: "🇺🇸",
      Monaco: "🇲🇨",
      Canada: "🇨🇦",
      Spain: "🇪🇸",
      Austria: "🇦🇹",
      "Great Britain": "🇬🇧",
      Hungary: "🇭🇺",
      Belgium: "🇧🇪",
      Netherlands: "🇳🇱",
      Italy: "🇮🇹",
      Azerbaijan: "🇦🇿",
      Singapore: "🇸🇬",
      "United States": "🇺🇸",
      Mexico: "🇲🇽",
      Brazil: "🇧🇷",
      Qatar: "🇶🇦",
      "Abu Dhabi": "🇦🇪"
    }

    return flags[countryName] || "🏁"
  }

  function formatDate(dateValue) {
    if (!dateValue) {
      return "Date unavailable"
    }

    return new Date(dateValue).toLocaleDateString()
  }

  async function handleLoadSessions() {
    try {
      const data = await getSessionsByYear(year)
      setSessions(data)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="sessions-page">
      <h1 className="page-title">
        RACE SESSIONS
      </h1>

      <div className="sessions-controls">
        <select
          value={year}
          onChange={(event) => setYear(event.target.value)}
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
        </select>

        <button onClick={handleLoadSessions}>
          LOAD SESSIONS
        </button>
      </div>

      <div className="sessions-grid">
        {sessions.map((session) => (
          <Link
            key={session.session_key}
            to={`/sessions/${session.session_key}`}
            className="session-card"
          >
            <h2>
              {session.session_name}
            </h2>

            <p>
              {session.meeting_name}
            </p>

            <span className="session-country">
              {getFlag(session.country_name)} {session.country_name}
            </span>

            <span>
              {formatDate(session.date_start)}
            </span>

            <small>
              Session key: {session.session_key}
            </small>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Sessions