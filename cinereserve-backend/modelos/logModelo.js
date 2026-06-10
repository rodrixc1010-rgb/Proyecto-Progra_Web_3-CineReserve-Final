import { pool } from '../config/bd.js';

export const registrarLog = async (logData) => {
    const { usuario, ip, evento, browser } = logData;
    await pool.query(
        'INSERT INTO logs_acceso (usuario, ip, evento, browser) VALUES (?, ?, ?, ?)',
        [usuario, ip, evento, browser]
    );
    return true;
};