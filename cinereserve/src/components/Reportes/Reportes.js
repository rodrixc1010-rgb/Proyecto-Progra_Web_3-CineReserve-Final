import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./Reportes.css";

export default function Reportes() {
  // Estado para guardar los datos reales de la base de datos
  const [datosPeliculas, setDatosPeliculas] = useState([]);

  // Pedir los datos al backend al cargar la página
  useEffect(() => {
    fetch('http://localhost:3001/api/peliculas')
      .then(res => res.json())
      .then(data => {
        // Adaptamos los datos para que el gráfico los lea perfectamente
        const datosAdaptados = data.map(peli => ({
          nombre: peli.titulo,
          calificacion: parseFloat(peli.calificacionGlobal)
        }));
        setDatosPeliculas(datosAdaptados);
      })
      .catch(err => console.error("Error cargando estadísticas:", err));
  }, []);

  const tiposSalas = [
    { name: "Tradicional 2D", value: 500 },
    { name: "Experiencia 3D", value: 300 },
    { name: "Salas VIP", value: 190 },
  ];

  const COLORES_PASTEL = ["#e50914", "#555555", "#b3b3b3"];

  // Función para capturar la pantalla y descargar el PDF
  const descargarPDF = () => {
    const input = document.getElementById('zona-exportar');
    html2canvas(input, { backgroundColor: '#121212' }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4'); // 'l' para formato horizontal (landscape)
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.setFontSize(16);
      pdf.setTextColor(229, 9, 20); // Color rojo CineReserve
      pdf.text("Reporte Estadístico Oficial - CineReserve", 15, 15);
      
      pdf.addImage(imgData, 'PNG', 0, 25, pdfWidth, pdfHeight);
      pdf.save('Reportes_CineReserve.pdf');
    });
  };

  return (
    <div className="reportes-container">
      <div className="reportes-header">
        <h2>Panel de Administración y Estadísticas</h2>
        <p>Análisis en tiempo real de CineReserve</p>
        <button className="btn-exportar-pdf" onClick={descargarPDF}>
          📥 Exportar a PDF
        </button>
      </div>

      {/* Se captura todo lo que esté dentro de este ID para el PDF */}
      <div id="zona-exportar" className="graficos-grid">
        
        <div className="grafico-card">
          <h3>Nivel de Calificación por Película</h3>
          <div className="grafico-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={datosPeliculas}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis
                  dataKey="nombre"
                  stroke="#ccc"
                  tick={{ fontSize: 12 }}
                  interval={0}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#ccc" domain={[0, 5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#222",
                    border: "1px solid #444",
                    color: "#fff",
                  }}
                  cursor={{ fill: "rgba(255, 255, 255, 0.1)" }}
                />
                <Legend wrapperStyle={{ color: "#ccc", paddingTop: "20px" }} />
                <Bar
                  dataKey="calificacion"
                  name="Estrellas (0 a 5)"
                  fill="#e50914"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grafico-card">
          <h3>Preferencias de Formato (Salas)</h3>
          <div className="grafico-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tiposSalas}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {tiposSalas.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORES_PASTEL[index % COLORES_PASTEL.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#222",
                    border: "1px solid #444",
                    color: "#fff",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ color: "#ccc" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}