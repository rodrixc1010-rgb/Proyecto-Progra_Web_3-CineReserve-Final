// rutas/peliculaRutas.js
import express from 'express';
import { obtPeliculas, obtPelicula, crearPelicula, modificarPelicula, borrarPelicula } from '../controladores/peliculaControlador.js';

const rutas = express.Router();

rutas.get('/', obtPeliculas);
rutas.get('/:id', obtPelicula);
rutas.post('/', crearPelicula);
rutas.patch('/:id', modificarPelicula);
rutas.delete('/:id', borrarPelicula);

export default rutas;