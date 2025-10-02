import Pelicula from '../models/Pelicula.js';

// Helper para manejo de errores
const handleNotFound = (res, entidad = 'Pelicula') => res.status(404).json({ mensaje: `${entidad} no encontrada` });

export const listarPeliculas = async (req, res) => {
  try {
    const { director, genero, titulo, minCalificacion, maxCalificacion } = req.query;
    const filtro = {};
    if (director) filtro.director = new RegExp(director, 'i');
    if (titulo) filtro.titulo = new RegExp(titulo, 'i');
    if (genero) filtro.genero = { $in: genero.split(',').map(g => g.trim()) };
    if (minCalificacion || maxCalificacion) {
      filtro.calificacion = {};
      if (minCalificacion) filtro.calificacion.$gte = Number(minCalificacion);
      if (maxCalificacion) filtro.calificacion.$lte = Number(maxCalificacion);
    }
    const peliculas = await Pelicula.find(filtro).lean();
    res.json(peliculas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const obtenerPelicula = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id).lean();
    if (!pelicula) return handleNotFound(res);
    res.json(pelicula);
  } catch (err) {
    res.status(400).json({ error: 'ID inválido' });
  }
};

export const crearPelicula = async (req, res) => {
  try {
    const nueva = new Pelicula(req.body);
    await nueva.save();
    res.status(201).json(nueva);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Título duplicado' });
    res.status(400).json({ error: err.message });
  }
};

export const actualizarPelicula = async (req, res) => {
  try {
    const actualizada = await Pelicula.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!actualizada) return handleNotFound(res);
    res.json(actualizada);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const eliminarPelicula = async (req, res) => {
  try {
    const eliminada = await Pelicula.findByIdAndDelete(req.params.id);
    if (!eliminada) return handleNotFound(res);
    res.json({ mensaje: 'Pelicula eliminada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
