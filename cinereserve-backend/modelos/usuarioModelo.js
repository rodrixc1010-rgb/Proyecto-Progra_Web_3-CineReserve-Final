// modelos/usuarioModelo.js
import { pool } from '../config/bd.js';

// ---- Para el Login y Registro ----
export const buscarUsuarioPorNombre = async (usuario) => {
    const [resultado] = await pool.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario]);
    return resultado[0]; // Retorna el usuario si existe, o undefined si no
};

export const crearUsuario = async (usuario, passwordEncriptada) => {
    const [resultado] = await pool.query(
        'INSERT INTO usuarios (usuario, password) VALUES (?, ?)',
        [usuario, passwordEncriptada]
    );
    return resultado.insertId;
};

// ---- Para la cámara de seguridad (Logs) ----
export const registrarLog = async (logData) => {
    const { usuario, ip, evento, browser } = logData;
    await pool.query(
        'INSERT INTO logs_acceso (usuario, ip, evento, browser) VALUES (?, ?, ?, ?)',
        [usuario, ip, evento, browser]
    );
    return true;
};