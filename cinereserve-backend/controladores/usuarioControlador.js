// controladores/usuarioControlador.js
import bcrypt from 'bcryptjs';
import { buscarUsuarioPorNombre, crearUsuario, registrarLog } from '../modelos/usuarioModelo.js';

export const registro = async (req, res) => {
    const { usuario, password } = req.body;
    try {
        // Verificamos si el usuario ya existe
        const existe = await buscarUsuarioPorNombre(usuario);
        if (existe) {
            return res.status(400).json({ mensaje: 'El usuario ya existe' });
        }

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        // Guardar en BD
        await crearUsuario(usuario, passwordEncriptada);
        res.status(201).json({ mensaje: 'Usuario registrado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const login = async (req, res) => {
    const { usuario, password } = req.body;
    try {
        const userBD = await buscarUsuarioPorNombre(usuario);
        if (!userBD) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        // Comparamos contraseñas
        const passwordValida = await bcrypt.compare(password, userBD.password);
        if (!passwordValida) {
            return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
        }

        res.status(200).json({ mensaje: 'Login exitoso', usuario: userBD.usuario });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const crearLog = async (req, res) => {
    try {
        await registrarLog(req.body);
        res.status(201).json({ mensaje: 'Log de acceso registrado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};