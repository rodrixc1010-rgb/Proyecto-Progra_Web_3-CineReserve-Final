import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // <-- Herramientas de viaje
import Swal from "sweetalert2";
import "./Dulceria.css";

export default function Dulceria() {
  const location = useLocation();
  const navigate = useNavigate();

  // ATRAPAMOS LOS BOLETOS (Si entró directo al CandyBar sin boletos, ponemos 0)
  const datosEntradas = location.state?.entradas || {
    cantidad: 0,
    pelicula: "Ninguna",
    subtotal: 0,
  };

  // Estado para guardar lo que el usuario va comprando (snacks)
  const [carrito, setCarrito] = useState([]);

  // TUS PRODUCTOS DEL CANDY BAR CON IMÁGENES REALES
  const productos = [
    {
      id: 1,
      nombre: "Combo Panchito",
      descripcion: "1 Pipoca + 2 Refrescos + HotDog",
      precio: 70,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1744042649_COMBO_PANCHITO_350X233_PX.jpg&w=384&q=75",
    },
    {
      id: 2,
      nombre: "Pipocas 2x 60 bs",
      descripcion: "2 Pipocas",
      precio: 60,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1743706106_COMBO_WEB_2_X_40_BS_320_X_233_PX.jpg&w=384&q=75",
    },
    {
      id: 3,
      nombre: "COMBO ÉPICO",
      descripcion: "Pipocas grande + 1 Refresco + 1 Refresco Especial",
      precio: 200,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1777044685_thumb_combo_epico_zoo.jpeg&w=384&q=75",
    },
    {
      id: 4,
      nombre: "PIPOQUERO HEXAGONAL",
      descripcion: "1 Pipoca Grande",
      precio: 50,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1752163400_PIPOCA_HEXAGONAL.jpeg&w=384&q=75",
    },
    {
      id: 5,
      nombre: "Combo Hexagonal",
      descripcion: "1 Pipoca Grande + 2 Refresco",
      precio: 100,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1748381114_COMBO_HEXAGONAL.jpg&w=384&q=75",
    },
    {
      id: 6,
      nombre: "Combo Fanático",
      descripcion: "1 Pipoca Especial + 2 Refresco Especial",
      precio: 510,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1773926693_THUMB_CF_Chico.jpeg&w=384&q=75",
    },
    {
      id: 7,
      nombre: "Combo PelÍcula 2",
      descripcion: "1 Pipoca Grande + 1 Refresco + 1 Refresco Especial",
      precio: 265,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1773926346_THUMB_CP2_Chico.jpeg&w=384&q=75",
    },
    {
      id: 8,
      nombre: "Combo PelÍcula 1",
      descripcion: "1 Pipoca Especial + 2 Refresco",
      precio: 265,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1773926390_THUMB_CP1_Chico.jpeg&w=384&q=75",
    },
    {
      id: 9,
      nombre: "M&M's Chocolate",
      descripcion: "1 Pipoca + 1 Refresco + Chocolate",
      precio: 70,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1773266253_COMBO_CHOCOLATE_MM.jpeg&w=384&q=75",
    },
    {
      id: 10,
      nombre: "Combo Duo",
      descripcion: "1 Pipoca + 1 Refresco + Doritos",
      precio: 80,
      img: "https://www.multicine.com.bo/_next/image?url=https%3A%2F%2Fmulticine.static.cinesync.io%2Fimages%2Fproduct%2Fpro_1743629436_COMBO_NACHOS_350_X_233_PX.jpg&w=384&q=75",
    },
  ];

  // Función para agregar al carrito
  const agregarAlCarrito = (producto) => {
    const itemExistente = carrito.find((item) => item.id === producto.id);
    if (itemExistente) {
      // Si ya está, le sumamos 1 a la cantidad
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      // Si no está, lo agregamos con cantidad 1
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  // Función para vaciar el carrito
  const vaciarCarrito = () => setCarrito([]);

  // MATEMÁTICAS PARA LOS TOTALES
  const subtotalDulceria = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );
  const totalGeneral = datosEntradas.subtotal + subtotalDulceria;

  // LÓGICA MODIFICADA PARA IR AL PAGO FINAL
  const irAPagar = () => {
    if (totalGeneral === 0) {
      Swal.fire({
        icon: "warning",
        title: "Carrito Vacío",
        text: "No has seleccionado boletos ni snacks.",
        background: "#1a1a1a",
        color: "#fff",
      });
      return;
    }

    // Navegamos a la pantalla de pago enviando la suma de boletos y snacks
    navigate("/pago", {
      state: {
        entradas: datosEntradas,
        candyBar: {
          descripcion:
            carrito.length > 0
              ? `${carrito.length} snacks seleccionados`
              : "Sin snacks",
          subtotal: subtotalDulceria,
        },
        total: totalGeneral,
      },
    });
  };

  return (
    <div className="dulceria-container">
      <div className="dulceria-header">
        <h2>
          🍿 Candy <span>Bar</span>
        </h2>
        <p>Acompaña tu película con los mejores snacks antes de pagar</p>
      </div>

      <div className="dulceria-layout">
        {/* --- Lado Izquierdo: Los Productos --- */}
        <div className="grid-productos">
          {productos.map((prod) => (
            <div key={prod.id} className="card-snack">
              <img src={prod.img} alt={prod.nombre} className="snack-img" />
              <div className="snack-info">
                <h3>{prod.nombre}</h3>
                <p className="snack-desc">{prod.descripcion}</p>
                <div className="snack-bottom">
                  <span className="snack-precio">Bs. {prod.precio}</span>
                  <button
                    className="btn-agregar"
                    onClick={() => agregarAlCarrito(prod)}
                  >
                    + Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- Lado Derecho: El Carrito Combinado --- */}
        <div className="carrito-panel">
          <h3>🛒 Tu Pedido Completo</h3>

          {/* Mostramos los Boletos que trajo de la Cartelera (Si hay) */}
          {datosEntradas.cantidad > 0 && (
            <div
              className="item-carrito"
              style={{ borderColor: "#e50914", marginBottom: "15px" }}
            >
              <div className="item-detalles">
                <span className="item-nombre" style={{ color: "#e50914" }}>
                  🎟️ {datosEntradas.pelicula}
                </span>
                <span className="item-cant">
                  {datosEntradas.cantidad} Tickets de Cine
                </span>
              </div>
              <span className="item-subtotal">
                Bs. {datosEntradas.subtotal}
              </span>
            </div>
          )}

          {/* Mostramos los Snacks elegidos */}
          {carrito.length === 0 ? (
            <p className="carrito-vacio">
              Aún no agregaste snacks. ¡Están deliciosos!
            </p>
          ) : (
            <div className="carrito-items">
              {carrito.map((item) => (
                <div key={item.id} className="item-carrito">
                  <div className="item-detalles">
                    <span className="item-nombre">🍿 {item.nombre}</span>
                    <span className="item-cant">x{item.cantidad}</span>
                  </div>
                  <span className="item-subtotal">
                    Bs. {item.precio * item.cantidad}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="carrito-footer">
            <div className="total-compra">
              <span>Total Final:</span>
              <span>Bs. {totalGeneral}</span>
            </div>

            <button
              className="btn-pagar-carrito"
              onClick={irAPagar}
              disabled={totalGeneral === 0}
            >
              PAGAR AHORA
            </button>

            {carrito.length > 0 && (
              <button className="btn-vaciar" onClick={vaciarCarrito}>
                Vaciar Snacks
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
