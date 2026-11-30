import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <p className="home-label">
          FORMULA ONE ANALYTICS PLATFORM
        </p>

        <h1>
          RACEPULSE
        </h1>

        <p className="home-description">
          Explore race results, telemetry, tyre strategy,
          driver comparisons and paddock insights in one place.
        </p>

        <div className="home-actions">
          <Link to="/sessions">
            EXPLORE SESSIONS
          </Link>

          <Link to="/standings">
            VIEW STANDINGS
          </Link>
        </div>
      </section>

      <section className="home-modules">
        <Link to="/sessions" className="home-module-card">
          <h2>Telemetry</h2>
          <p>Speed, throttle, brake traces and track replay.</p>
        </Link>

        <Link to="/standings" className="home-module-card">
          <h2>Standings</h2>
          <p>Driver and constructor championship tables.</p>
        </Link>

        <Link to="/comparisons" className="home-module-card">
          <h2>Comparisons</h2>
          <p>Compare drivers with statistics and charts.</p>
        </Link>

        <Link to="/paddock" className="home-module-card">
          <h2>Paddock</h2>
          <p>Teams, drivers, history and profile pages.</p>
        </Link>
      </section>
    </div>
  )
}

export default Home