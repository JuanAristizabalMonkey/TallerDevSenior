import express from 'express';
import * as reservasController from '../controllers/reserva_controller.js';

const router = express.Router();

router.post('/', reservasController.crearReserva);
router.delete('/:id', reservasController.cancelarReserva);

export default router;