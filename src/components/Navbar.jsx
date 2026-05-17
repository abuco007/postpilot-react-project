import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-mark">P</span>
        <span>PostPilot</span>
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/planner">Planner</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
