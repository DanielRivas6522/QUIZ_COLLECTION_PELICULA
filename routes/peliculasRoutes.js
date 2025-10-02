import { Router } from 'express';
import { listarPeliculas, obtenerPelicula, crearPelicula, actualizarPelicula, eliminarPelicula } from '../controllers/peliculasController.js';

const router = Router();

router.get('/', listarPeliculas); // ?director=&genero=Accion,Drama&minCalificacion=7
router.get('/:id', obtenerPelicula);
router.post('/', crearPelicula);
router.put('/:id', actualizarPelicula);
router.delete('/:id', eliminarPelicula);

export default router;
