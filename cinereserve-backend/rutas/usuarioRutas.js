// rutas/usuarioRutas.js
import express from 'express';
import { registro, login, crearLog } from '../controladores/usuarioControlador.js';

const rutas = express.Router();

// Todas estas usan POST porque envían contraseñas o datos sensibles ocultos
rutas.post('/registro', registro);
rutas.post('/login', login);
rutas.post('/log', crearLog);

export default rutas;