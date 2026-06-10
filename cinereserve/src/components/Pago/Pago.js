import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Pago.css";

export default function Pago() {
  const location = useLocation();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [metodoPago, setMetodoPago] = useState("QR");
  const [procesando, setProcesando] = useState(false);
  const resumenCompra = location.state || {
    entradas: { cantidad: 0, pelicula: "Ninguna", subtotal: 0 },
    candyBar: { descripcion: "Ninguno", subtotal: 0 },
    total: 0,
  };

  const handlePago = (e) => {
    e.preventDefault();
    if (resumenCompra.total === 0) {
      Swal.fire({
        icon: "error",
        title: "Carrito vacío",
        text: "No has seleccionado boletos ni snacks.",
        background: "var(--bg-tarjetas)",
        color: "var(--texto-principal)",
      });
      return;
    }

    if (!nombre.trim()) {
      Swal.fire({
        icon: "error",
        title: "Faltan datos",
        text: "Por favor, ingresa el nombre para la factura/recibo.",
        background: "var(--bg-tarjetas)",
        color: "var(--texto-principal)",
      });
      return;
    }

    setProcesando(true);

    setTimeout(() => {
      setProcesando(false);
      Swal.fire({
        icon: "success",
        title: "¡Pago Exitoso!",
        html: `
          <div style="text-align: left; font-size: 0.95rem;">
            <p><b>Cliente:</b> ${nombre}</p>
            <p><b>Película:</b> ${resumenCompra.entradas.pelicula} (${resumenCompra.entradas.cantidad} tickets)</p>
            <p><b>Método:</b> ${metodoPago}</p>
            <p><b>Total Pagado:</b> Bs. ${resumenCompra.total}</p>
            <hr style="border-color: #444; margin: 15px 0;" />
            <p style="color: #4caf50; text-align: center; font-weight: bold;">Tus boletos y recibo han sido generados.</p>
          </div>
        `,
        background: "var(--bg-tarjetas)",
        color: "var(--texto-principal)",
        confirmButtonColor: "#e50914",
        confirmButtonText: "Finalizar Compra",
      }).then(() => {
        navigate("/peliculas");
      });
    }, 3000);
  };

  return (
    <div className="pago-container">
      <div className="pago-header">
        <h2>
          Finalizar <span>Compra</span>
        </h2>
        <p>Estás a un paso de disfrutar tu película</p>
      </div>

      <div className="pago-layout">
        <div className="pago-resumen">
          <h3>Resumen de tu pedido</h3>

          <div className="resumen-item">
            <div className="item-info">
              <span className="item-icono">🎟️</span>
              <div>
                <h4>{resumenCompra.entradas.cantidad}x Entradas</h4>
                <p>{resumenCompra.entradas.pelicula}</p>
              </div>
            </div>
            <span className="item-precio">
              Bs. {resumenCompra.entradas.subtotal}
            </span>
          </div>

          <div className="resumen-item">
            <div className="item-info">
              <span className="item-icono">🍿</span>
              <div>
                <h4>Candy Bar</h4>
                <p>{resumenCompra.candyBar.descripcion}</p>
              </div>
            </div>
            <span className="item-precio">
              Bs. {resumenCompra.candyBar.subtotal}
            </span>
          </div>

          <div className="resumen-total">
            <span>Total a Pagar</span>
            <span className="monto-total">Bs. {resumenCompra.total}</span>
          </div>
        </div>

        <div className="pago-formulario-caja">
          <form onSubmit={handlePago}>
            <div className="grupo-input">
              <label>Nombre Completo (Para la factura)</label>
              <input
                type="text"
                placeholder="Ej. Juan Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <label className="label-metodo">Selecciona tu método de pago</label>
            <div className="opciones-pago">
              <div
                className={`opcion-pago ${metodoPago === "QR" ? "activa" : ""}`}
                onClick={() => setMetodoPago("QR")}
              >
                📱 Pago por QR
              </div>
              <div
                className={`opcion-pago ${
                  metodoPago === "Tarjeta" ? "activa" : ""
                }`}
                onClick={() => setMetodoPago("Tarjeta")}
              >
                💳 Tarjeta Débito/Crédito
              </div>
            </div>

            {metodoPago === "QR" && (
              <div className="contenedor-qr">
                <p>Escanea este código con tu aplicación bancaria:</p>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
                  alt="Código QR de Pago"
                  className="img-qr"
                />
              </div>
            )}

            {metodoPago === "Tarjeta" && (
              <div className="contenedor-tarjeta">
                <input
                  type="text"
                  placeholder="Número de Tarjeta (16 dígitos)"
                  maxLength="16"
                />
                <div className="tarjeta-doble">
                  <input type="text" placeholder="MM/AA" maxLength="5" />
                  <input type="text" placeholder="CVC" maxLength="3" />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-procesar-pago"
              disabled={procesando}
            >
              {procesando
                ? "Procesando pago..."
                : `Pagar Bs. ${resumenCompra.total}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
