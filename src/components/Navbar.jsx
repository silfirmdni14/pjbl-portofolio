import { NavLink } from "react-router-dom";
import "../index.css";

function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar container">
        <NavLink to="/" className="navbar-logo">
          <span className="logo-dot" />
          <span>Portfolio</span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/"          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end>Home</NavLink>
          <NavLink to="/experience" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Experience</NavLink>
          <NavLink to="/project"   className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Projects</NavLink>
          <NavLink to="/about"     className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About Me</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;