import express from 'express';
import { crearLog } from '../controladores/logControlador.js';

const rutas = express.Router();

rutas.post('/', crearLog);

export default rutas;