import React, { useState } from "react";
import Swal from "sweetalert2";
import ReCAPTCHA from "react-google-recaptcha";
import "./Login.css";

export default function Login({ cerrarLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaValido, setCaptchaValido] = useState(false);
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState("");

  const handleCaptcha = (value) => {
    if (value) {
      setCaptchaValido(true);
    } else {
      setCaptchaValido(false);
    }
  };

  const evaluarPassword = (pass) => {
    if (pass.length === 0) return { texto: "", color: "transparent" };
    if (pass.length < 6) return { texto: "Débil", color: "#dc3545" }; 
    
    const tieneNumero = /\d/.test(pass);
    const tieneMayuscula = /[A-Z]/.test(pass);
    const tieneEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);

    if (pass.length >= 8 && tieneNumero && tieneMayuscula && tieneEspecial) {
      return { texto: "Fuerte", color: "#28a745" }; 
    } else if (pass.length >= 6 && (tieneNumero || tieneMayuscula)) {
      return { texto: "Intermedio", color: "#ffc107" }; 
    }
    return { texto: "Débil", color: "#dc3545" }; 
  };

  const fuerza = evaluarPassword(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaValido) {
      Swal.fire({ icon: "error", title: "Falta el CAPTCHA", text: "Por favor, demuestra que eres humano.", background: "#141414", color: "#fff" });
      return;
    }
    if (!email.trim() || !password.trim() || (esRegistro && !nombre.trim())) {
      Swal.fire({ icon: "warning", title: "Campos vacíos", text: "Por favor, completa todos los datos.", background: "#141414", color: "#fff" });
      return;
    }

    if (esRegistro) {
      try {
        const respuesta = await fetch("http://localhost:3001/api/usuarios/registro", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usuario: email, password: password }),
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {
          Swal.fire({ icon: "success", title: "¡Éxito!", text: `Cuenta creada para ${nombre}. Tu contraseña fue guardada de forma segura.`, background: "#141414", color: "#fff" });
          setEsRegistro(false); 
          setPassword("");
        } else {
          Swal.fire({ icon: "error", title: "Ups", text: datos.mensaje || datos.error || "Error al registrar", background: "#141414", color: "#fff" });
        }
      } catch (error) {
        Swal.fire({ icon: "error", title: "Error de conexión", text: "Asegúrate de que tu Backend esté encendido.", background: "#141414", color: "#fff" });
      }
    } else {
      try {
        const respuesta = await fetch("http://localhost:3001/api/usuarios/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usuario: email, password: password }),
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {
          // PUNTO 11: EL LOG DE ACCESO (Si el login fue exitoso)
          const browserInfo = navigator.userAgent.substring(0, 100); 
          
          fetch("http://localhost:3001/api/logs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              usuario: email, 
              ip: "127.0.0.1",
              evento: "ingreso", 
              browser: browserInfo 
            }),
          }).catch(err => console.error("Error guardando log", err));

          Swal.fire({ icon: "success", title: "¡Bienvenido!", text: "Iniciaste sesión correctamente.", background: "#141414", color: "#fff", timer: 1500, showConfirmButton: false });
          cerrarLogin();
        } else {
          Swal.fire({ icon: "error", title: "Acceso Denegado", text: datos.mensaje || "Credenciales incorrectas.", background: "#141414", color: "#fff" });
        }
      } catch (error) {
        Swal.fire({ icon: "error", title: "Error", text: "Fallo al conectar con el servidor.", background: "#141414", color: "#fff" });
      }
    }
  };

  return (
    <div className="login-modal-overlay" onClick={cerrarLogin}>
      <div className="login-glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="btn-cerrar-login" onClick={cerrarLogin}>
          ✕
        </button>

        <h2 className="login-title">
          {esRegistro ? (
            "Crear Cuenta"
          ) : (
            <>
              Bienvenido a <span>CineReserve</span>
            </>
          )}
        </h2>
        <p className="login-subtitle">
          {esRegistro
            ? "Únete a la mejor experiencia del cine"
            : "Ingresa tus credenciales para continuar"}
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          {esRegistro && (
            <div className="input-group">
              <label>Nombre Completo</label>
              <input
                type="text"
                className="input-dark"
                placeholder="Ej. Juan Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
          )}

          <div className="input-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              className="input-dark"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              className="input-dark"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {esRegistro && password.length > 0 && (
            <div style={{ color: fuerza.color, fontSize: "0.85rem", marginTop: "-12px", marginBottom: "15px", textAlign: "right", fontWeight: "bold", transition: "color 0.3s" }}>
              Seguridad: {fuerza.texto}
            </div>
          )}

          <div className="captcha-real-container">
            <ReCAPTCHA
              sitekey="6Ld9oBYtAAAAAB9icV5XawzblxDH9LiaCOE6Zhxl"
              onChange={handleCaptcha}
              theme="dark"
            />
          </div>

          <button type="submit" className="btn-ingresar">
            {esRegistro ? "Registrarme" : "Ingresar al Sistema"}
          </button>
        </form>
        <div className="login-footer">
          <p>
            {esRegistro ? "¿Ya tienes una cuenta?" : "¿No tienes cuenta?"}{" "}
            <span
              className="link-registro"
              onClick={() => { setEsRegistro(!esRegistro); setPassword(""); }}
            >
              {esRegistro ? "Inicia sesión aquí" : "Regístrate aquí"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}