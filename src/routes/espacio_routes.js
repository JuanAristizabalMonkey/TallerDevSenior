import express from 'express';
import * as espaciosController from '../controllers/espacio_controller.js';

const router = express.Router();

router.get('/', espaciosController.listarEspacios);
router.get('/:id', espaciosController.obtenerEspacio);
router.patch('/:id/estado', espaciosController.cambiarEstado);
router.post('/agregar', espaciosController.agregarEspacio);

export default router;