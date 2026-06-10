import { registrarLog } from '../modelos/logModelo.js';

export const crearLog = async (req, res) => {
    try {
        await registrarLog(req.body);
        res.status(201).json({ mensaje: 'Log de acceso registrado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};