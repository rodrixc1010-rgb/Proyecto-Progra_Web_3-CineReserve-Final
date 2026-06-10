// index.js
import express from 'express';
import cors from 'cors';
import peliculaRutas from './rutas/peliculaRutas.js';
import usuarioRutas from './rutas/usuarioRutas.js';
import logRutas from './rutas/logRutas.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/peliculas', peliculaRutas);
app.use('/api/usuarios', usuarioRutas);
app.use('/api/logs', logRutas);
// Iniciar servidor
const PUERTO = 3001;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor MVC corriendo en http://localhost:${PUERTO}`);
});