import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
export default function Navbar({ abrirLogin }) {
  const [menuActivo, setMenuActivo] = useState(false);
  const [temaOscuro, setTemaOscuro] = useState(true);

  const location = useLocation();

  if (location.pathname === "/") {
    return null;
  }

  const toggleTema = () => {
    const nuevoTema = !temaOscuro;
    setTemaOscuro(nuevoTema);
    document.body.setAttribute("data-theme", nuevoTema ? "dark" : "light");
  };

  const toggleMenu = () => setMenuActivo(!menuActivo);
  const cerrarMenu = () => setMenuActivo(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" onClick={cerrarMenu}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Cinemark_Logo.svg"
            alt="Cinemark Logo"
            className="logo-img"
          />
        </Link>
      </div>

      <div className="navbar-right">
        <button className="btn-toggle-theme" onClick={toggleTema}>
          {temaOscuro ? "☀️" : "🌙"}
        </button>

        <div
          className={`hamburger ${menuActivo ? "activo" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <ul className={`navbar-links ${menuActivo ? "activo" : ""}`}>
        <li>
          <Link to="/" onClick={cerrarMenu}>
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/peliculas" onClick={cerrarMenu}>
            Cartelera (CRUD)
          </Link>
        </li>
        <li>
          <Link to="/reportes" onClick={cerrarMenu}>
            Reportes
          </Link>
        </li>
        <li>
          <Link to="/dulceria" onClick={cerrarMenu}>
            Candy Bar
          </Link>
        </li>
        <li>
          <button
            className="btn-login-nav"
            onClick={() => {
              abrirLogin();
              cerrarMenu();
            }}
          >
            Iniciar Sesión
          </button>
        </li>
      </ul>
    </nav>
  );
}
