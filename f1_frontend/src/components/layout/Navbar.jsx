import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        RACEPULSE
      </Link>

      <div className="navbar-links">
        <Link to="/">HOME</Link>
        <Link to="/standings">STANDINGS</Link>
        <Link to="/constructors">CONSTRUCTORS</Link>
        <Link to="/paddock">PADDOCK</Link>
        <Link to="/comparisons">COMPARISONS</Link>
        <Link to="/sessions">SESSIONS</Link>
      </div>
    </nav>
  )
}

export default Navbar