import "./navbar.css";

import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <section className="navbar">
      <div className="container nav-content">
        <NavLink to="/" className="logo">
          Boxing<span>.</span>
          <small>CLUB SERAING</small>
        </NavLink>

        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/">Accueil</NavLink>
            </li>
            <li>
              <NavLink>Le club</NavLink>
            </li>
            <li>
              <NavLink>Disciplines</NavLink>
            </li>
            <li>
              <NavLink>Compétition</NavLink>
            </li>
            <li>
              <NavLink to="/gallery">Galerie</NavLink>
            </li>
          </ul>
        </nav>

        <Link className="nav-cta">Nous rejoindre ↗</Link>
      </div>
    </section>
  );
}
