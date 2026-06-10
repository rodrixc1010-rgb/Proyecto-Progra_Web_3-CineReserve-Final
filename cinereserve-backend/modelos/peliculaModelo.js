// modelos/peliculaModelo.js
import { pool } from '../config/bd.js';

export const obtTodasPeliculas = async () => {
    // Obtenemos solo las películas que no han sido "eliminadas" lógicamente
    const [resultado] = await pool.query('SELECT * FROM peliculas WHERE estado = 1');
    return resultado;
};

export const obtPeliculaPorId = async (id) => {
    const [resultado] = await pool.query('SELECT * FROM peliculas WHERE id = ?', [id]);
    return resultado[0];
};

export const insertaPelicula = async (pelicula) => {
    const { titulo, genero, calificacionGlobal, img, trailer, estado } = pelicula;
    const [resultado] = await pool.query(
        'INSERT INTO peliculas (titulo, genero, calificacionGlobal, img, trailer, estado) VALUES (?, ?, ?, ?, ?, ?)',
        [titulo, genero, calificacionGlobal, img, trailer, estado || 1]
    );
    return { id: resultado.insertId, ...pelicula };
};

export const actualizaPelicula = async (id, pelicula) => {
    const { titulo, genero, calificacionGlobal, img, trailer, estado } = pelicula;
    await pool.query(
        'UPDATE peliculas SET titulo = ?, genero = ?, calificacionGlobal = ?, img = ?, trailer = ?, estado = ? WHERE id = ?',
        [titulo, genero, calificacionGlobal, img, trailer, estado, id]
    );
    return { id, ...pelicula };
};

export const eliminaPelicula = async (id) => {
    // Eliminación Lógica: Cambiamos el estado a 0 en vez de borrarla de la BD
    await pool.query('UPDATE peliculas SET estado = 0 WHERE id = ?', [id]);
    return id;
};