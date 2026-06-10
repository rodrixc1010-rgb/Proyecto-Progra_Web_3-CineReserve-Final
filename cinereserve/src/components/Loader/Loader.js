import React, { useState, useEffect } from "react";
import "./Loader.css";

export default function Loader() {
  const [numero, setNumero] = useState(3);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setNumero((prev) => (prev > 1 ? prev - 1 : "🎬"));
    }, 800);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="loader-wrapper">
      <div className="circulo-cine">
        <div className="linea-giratoria"></div>
        <h1 className="numero-cuenta">{numero}</h1>
      </div>
      <p className="texto-preparando">Preparando la sala...</p>
    </div>
  );
}
