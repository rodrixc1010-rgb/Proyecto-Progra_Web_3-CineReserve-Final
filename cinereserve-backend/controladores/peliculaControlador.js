// controladores/peliculaControlador.js
import { obtTodasPeliculas, obtPeliculaPorId, insertaPelicula, actualizaPelicula, eliminaPelicula } from '../modelos/peliculaModelo.js';
import { check, validationResult } from 'express-validator';

export const obtPeliculas = async (req, res) => {
    try {
        const peliculas = await obtTodasPeliculas();
        res.status(200).json(peliculas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const obtPelicula = async (req, res) => {
    try {
        const pelicula = await obtPeliculaPorId(req.params.id);
        if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
        res.status(200).json(pelicula);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const crearPelicula = async (req, res) => {
    try {
        // Validaciones del servidor
        await check('titulo').notEmpty().withMessage('El título no puede ir vacío').run(req);
        
        const errores = validationResult(req);
        if (!errores.isEmpty()) return res.status(400).send({ mensaje: errores.array() });

        const peliculaNueva = await insertaPelicula(req.body);
        res.status(201).json(peliculaNueva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const modificarPelicula = async (req, res) => {
    try {
        const pelicula = await obtPeliculaPorId(req.params.id);
        if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });

        await check('titulo').notEmpty().withMessage('El título no puede ir vacío').run(req);
        
        const errores = validationResult(req);
        if (!errores.isEmpty()) return res.status(400).send({ mensaje: errores.array() });

        const peliculaActualizada = await actualizaPelicula(req.params.id, req.body);
        res.status(200).json(peliculaActualizada);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const borrarPelicula = async (req, res) => {
    try {
        const pelicula = await obtPeliculaPorId(req.params.id);
        if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });

        await eliminaPelicula(req.params.id);
        res.status(200).json({ mensaje: 'Película eliminada lógicamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};