import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "./components/Inicio/Inicio";
import Admin from "./components/Admin/Admin";
import Cartelera from "./components/Cartelera/Cartelera";
import Reportes from "./components/Reportes/Reportes";
import Dulceria from "./components/Dulceria/Dulceria";
import Pago from "./components/Pago/Pago";
import Login from "./components/Login/Login";
import Navbar from "./components/Navbar/Navbar";
import "./styles.css";

export default function App() {
  const [mostrarLogin, setMostrarLogin] = useState(false);

  return (
    <Router>
      <div className="App">
        <Navbar abrirLogin={() => setMostrarLogin(true)} />

        <div>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/peliculas" element={<Cartelera />} />
            <Route path="/reportes" element={<Reportes />} />
            <Route path="/dulceria" element={<Dulceria />} />
            <Route path="/pago" element={<Pago />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>

        {mostrarLogin && <Login cerrarLogin={() => setMostrarLogin(false)} />}
      </div>
    </Router>
  );
}
