import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Loader from "../Loader/Loader";
import "./Cartelera.css";

export default function Cartelera() {
  const navigate = useNavigate();

  const [trailerActual, setTrailerActual] = useState(null);

  const [reservaActual, setReservaActual] = useState(null);
  const [pasoReserva, setPasoReserva] = useState(1);
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [horaSeleccionada, setHoraSeleccionada] = useState(null);
  const [asientosSeleccionados, setAsientosSeleccionados] = useState([]);
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [calificaciones, setCalificaciones] = useState({});

  // --- CONEXIÓN AL BACKEND ---
  const [peliculas, setPeliculas] = useState([]);
  const [cargandoCartelera, setCargandoCartelera] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/peliculas')
      .then(response => response.json())
      .then(data => {
        setPeliculas(data);
        setCargandoCartelera(false);
      })
      .catch(error => {
        console.error("Error conectando con el backend:", error);
        setCargandoCartelera(false);
      });
  }, []);
  // ---------------------------

  const diasSemana = [
    "Jueves 7",
    "Viernes 8",
    "Sábado 9",
    "Domingo 10",
    "Lunes 11",
    "Martes 12",
    "Miércoles 13",
  ];
  const horarios = ["11:00 AM", "01:30 PM", "04:00 PM", "06:45 PM", "09:30 PM"];
  const asientosOcupados = [3, 7, 8, 12, 15];
  const totalAsientos = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ];

  const bannersDestacados = [
    {
      peliculaRef: peliculas.find((p) => p.titulo === "Mortal Kombat ll"),
      titulo: "MORTAL KOMBAT 2",
      duracion: "2h 0m",
      clasificacion: "14+",
      imagen: "https://4kwallpapers.com/images/walls/thumbs_3t/25813.jpg",
    },
    {
      peliculaRef: peliculas.find(
        (p) => p.titulo === "The Mandalorian and Grogu"
      ),
      titulo: "THE MANDALORIAN",
      duracion: "1h 55m",
      clasificacion: "12+",
      imagen:
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCG0WR-PSJGjJxti1SWjpwmEFJs6-ZpLPg2T0nBGOxrnFijg8R7nk7g72kgyWULM34PVWGpPI9AjCPHfPsPP3IKA6olNH4PZfn4Ms21Kd9DkEBEBwnPOfOJ6nk9dfY7whnonsJ_m7HFAEp3zcLng7sLXeJdv7IdR2YLJ8cj8Y0kYOyRz6BFZSUvpLP75Q9/s16000/din-djarin-and-grogu-head-to-the-big-screen-in-the-first-trailer-for-the-mandalorian-and-grogu.jpeg=w1133-h637-p-k-no-nu",
    },
    {
      peliculaRef: peliculas.find(
        (p) => p.titulo === "Super Mario Bros Galaxy"
      ),
      titulo: "SUPER MARIO BROS",
      duracion: "1h 32m",
      clasificacion: "TP",
      imagen:
        "https://preview.redd.it/new-mario-galaxy-movie-poster-v0-8306w6xq5ifg1.jpeg?width=1080&crop=smart&auto=webp&s=9b8d929988743690c5c153d2f6d4eb66c36e036c",
    },
  ];

  const [indiceActual, setIndiceActual] = useState(0);

  useEffect(() => {
    const temporizador = setInterval(() => {
      setIndiceActual((prev) =>
        prev === bannersDestacados.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(temporizador);
  }, [bannersDestacados.length]);
  
  const abrirTrailer = (url) => setTrailerActual(url);
  const cerrarTrailer = () => setTrailerActual(null);

  const abrirReserva = (peli) => {
    if(!peli) return;
    setReservaActual(peli);
    setPasoReserva(1);
    setDiaSeleccionado(null);
    setHoraSeleccionada(null);
    setAsientosSeleccionados([]);
  };

  const cerrarReserva = () => setReservaActual(null);

  const tocarAsiento = (asiento) => {
    if (asientosOcupados.includes(asiento)) return;
    if (asientosSeleccionados.includes(asiento)) {
      setAsientosSeleccionados(
        asientosSeleccionados.filter((a) => a !== asiento)
      );
    } else {
      setAsientosSeleccionados([...asientosSeleccionados, asiento]);
    }
  };
  
  const confirmarCompra = () => {
    if (asientosSeleccionados.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "¡Cuidado!",
        text: "Por favor selecciona al menos un asiento.",
        background: "#1a1a1a",
        color: "#ffffff",
        confirmButtonColor: "#e50914",
      });
      return;
    }

    cerrarReserva();

    const precioPorBoleto = 40;
    const costoTotalEntradas = asientosSeleccionados.length * precioPorBoleto;
    navigate("/dulceria", {
      state: {
        entradas: {
          cantidad: asientosSeleccionados.length,
          pelicula: reservaActual.titulo,
          subtotal: costoTotalEntradas,
        },
      },
    });
  };

  if (cargandoCartelera) {
    return <Loader mensaje="Conectando con la base de datos..." />;
  }

  return (
    <div className="cartelera-container">
      {procesandoPago && <Loader mensaje="Procesando pago seguro..." />}
      <div className="hero-carousel-wrapper">
        <div
          className="hero-carousel-track"
          style={{ transform: `translateX(-${indiceActual * 100}%)` }}
        >
          {bannersDestacados.map((banner, index) => (
            <div
              key={index}
              className="hero-slide"
              style={{
                background: `linear-gradient(to right, rgba(15,15,15,1) 5%, rgba(15,15,15,0.6) 50%, rgba(15,15,15,1) 95%), url('${banner.imagen}') center/cover`,
              }}
            >
              <div className="hero-content">
                <button
                  className="btn-hero-trailer"
                  onClick={() => abrirTrailer(banner.peliculaRef?.trailer)}
                >
                  ▶ Reproducir tráiler
                </button>
                <h1 className="hero-title">{banner.titulo}</h1>
                <div className="hero-details">
                  <span>🕒 {banner.duracion}</span>
                  <span className="hero-rating">{banner.clasificacion}</span>
                </div>
                <div className="hero-buttons">
                  <button
                    className="btn-hero-comprar"
                    onClick={() => abrirReserva(banner.peliculaRef)}
                  >
                    Comprar entradas
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <h2 className="titulo-cartelera">Cartelera Actual</h2>
      <div className="grid-peliculas">
        {peliculas.map((peli) => (
          <div key={peli.id} className="card-pelicula">
            <div className="imagen-container">
              <img src={peli.img} alt={peli.titulo} className="poster-img" />
            </div>
            <div className="card-info">
              <h3>{peli.titulo}</h3>
              <p className="genero">{peli.genero}</p>

              <div className="bloque-calificaciones">
                <div className="calificacion-global">
                  ⭐ {peli.calificacionGlobal}{" "}
                  <span className="texto-chico">/ 5 (Global)</span>
                </div>

                <div className="calificacion-usuario">
                  <span className="texto-chico">Tu nota:</span>
                  <div className="estrellas">
                    {[1, 2, 3, 4, 5].map((estrella) => (
                      <span
                        key={estrella}
                        className={
                          calificaciones[peli.id] >= estrella
                            ? "estrella activa"
                            : "estrella"
                        }
                        onClick={() =>
                          setCalificaciones({
                            ...calificaciones,
                            [peli.id]: estrella,
                          })
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="botones-card">
                <button
                  className="btn-trailer"
                  onClick={() => abrirTrailer(peli.trailer)}
                >
                  ▶ Trailer
                </button>
                <button
                  className="btn-reservar"
                  onClick={() => abrirReserva(peli)}
                >
                  🎟 Reservar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {trailerActual && (
        <div className="modal-trailer-overlay" onClick={cerrarTrailer}>
          <div
            className="modal-trailer-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="btn-cerrar-modal" onClick={cerrarTrailer}>
              X
            </button>
            <iframe
              width="100%"
              height="100%"
              src={trailerActual}
              title="Trailer"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      {reservaActual && (
        <div className="modal-reserva-overlay" onClick={cerrarReserva}>
          <div
            className="modal-reserva-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="btn-cerrar-modal" onClick={cerrarReserva}>
              X
            </button>
            <h3 style={{ marginBottom: "10px" }}>{reservaActual.titulo}</h3>

            {pasoReserva === 1 && (
              <div className="paso-horarios">
                <p className="instruccion">
                  1. Selecciona el día de la función:
                </p>
                <div className="chips-container">
                  {diasSemana.map((dia) => (
                    <button
                      key={dia}
                      className={`chip-btn ${
                        diaSeleccionado === dia ? "seleccionado" : ""
                      }`}
                      onClick={() => setDiaSeleccionado(dia)}
                    >
                      {" "}
                      {dia}{" "}
                    </button>
                  ))}
                </div>
                <p className="instruccion" style={{ marginTop: "20px" }}>
                  2. Selecciona el horario:
                </p>
                <div className="chips-container">
                  {horarios.map((hora) => (
                    <button
                      key={hora}
                      className={`chip-btn ${
                        horaSeleccionada === hora ? "seleccionado" : ""
                      }`}
                      onClick={() => setHoraSeleccionada(hora)}
                    >
                      {" "}
                      {hora}{" "}
                    </button>
                  ))}
                </div>
                <button
                  className="btn-comprar-final mt-20"
                  onClick={() => setPasoReserva(2)}
                  disabled={!diaSeleccionado || !horaSeleccionada}
                  style={{
                    opacity: !diaSeleccionado || !horaSeleccionada ? 0.5 : 1,
                  }}
                >
                  Continuar a Elegir Asientos ➔
                </button>
              </div>
            )}

            {pasoReserva === 2 && (
              <div className="paso-asientos">
                <p className="resumen-seleccion">
                  {diaSeleccionado} • {horaSeleccionada}
                </p>
                <div className="pantalla-cine"></div>
                <div className="grid-asientos">
                  {totalAsientos.map((asiento) => {
                    let claseCSS = "asiento libre";
                    if (asientosOcupados.includes(asiento))
                      claseCSS = "asiento ocupado";
                    if (asientosSeleccionados.includes(asiento))
                      claseCSS = "asiento seleccionado";
                    return (
                      <div
                        key={asiento}
                        className={claseCSS}
                        onClick={() => tocarAsiento(asiento)}
                      >
                        {" "}
                        {asiento}{" "}
                      </div>
                    );
                  })}
                </div>
                <div className="leyenda-asientos">
                  <div className="leyenda-item">
                    <div className="caja-color libre"></div> Libre
                  </div>
                  <div className="leyenda-item">
                    <div className="caja-color ocupado"></div> Ocupado
                  </div>
                  <div className="leyenda-item">
                    <div className="caja-color seleccionado"></div> Tu Selección
                  </div>
                </div>
                <div className="botones-paso2">
                  <button
                    className="btn-volver"
                    onClick={() => setPasoReserva(1)}
                  >
                    ⬅ Volver
                  </button>
                  <button
                    className="btn-comprar-final"
                    onClick={confirmarCompra}
                  >
                    Continuar al Candy Bar ➔
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}