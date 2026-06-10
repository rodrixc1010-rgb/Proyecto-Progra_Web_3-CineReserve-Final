import React from "react";
import { Link } from "react-router-dom";
import videoFondo from "./Publicidad Cinemark.mp4";
import "./Inicio.css";

export default function Inicio() {
  return (
    <div className="inicio-container">
      <video autoPlay loop muted playsInline className="video-bg">
        <source src={videoFondo} type="video/mp4" />
      </video>
      <div className="capa-oscura"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          VIVE LA
          <br />
          MAGIA DEL
          <br />
          CINE
        </h1>
        <p className="hero-subtitle">
          La mejor experiencia cinematográfica de La Paz y El Alto. Reserva tus
          entradas en segundos, asegura tu asiento favorito y no te pierdas
          ningún estreno.
        </p>

        <div className="hero-buttons">
          <Link to="/peliculas" className="btn-primario">
            🍿 Ver Cartelera
          </Link>
        </div>
      </div>
    </div>
  );
}
