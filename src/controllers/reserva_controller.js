import Reserva from '../models/reserva_model.js';
import Espacio from '../models/espacio_model.js';
import AppError from '../utils/appError.js';

export const crearReserva = async (req, res, next) => {
    try {
        const {espacioId} = req.body;

        if (!espacioId) {
            return next(new AppError('El ID del espacio es requerido', 400));
        }

        const espacio = await Espacio.findById(espacioId);

        if (!espacio) {
            return next(new AppError('Espacio no encontrado', 404));
        }
        if (espacio.estado === 'OCUPADO') {
            return next(new AppError('El espacio ya se encuentra reservado', 409));
        }

        if (espacio.estado === 'MANTENIMIENTO') {
            return next(new AppError('El espacio esta en mantenimiento', 409));
        }

        // Crear reserva y actualizar estado en la misma transacción lógica
        const reserva = await Reserva.create({ espacio: espacioId });
        
        // Actualizar estado del espacio
        await Espacio.findByIdAndUpdate(espacioId, { estado: 'OCUPADO' });

        res.status(201).json({
            status: 'Exitoso',
            data: reserva
        });
    } catch (error) {
        next(error);
    }
};

export const cancelarReserva = async (req, res, next) => {
    try {
        const reserva = await Reserva.findById(req.params.id);

        if (!reserva) {
            return next(new AppError('Reserva no encontrada', 404));
        }

        // Actualizar el espacio a disponible
        const espacioActualizado = await Espacio.findByIdAndUpdate(
            reserva.espacio,
            { estado: 'DISPONIBLE' },
            { new: true }
        );

        if (!espacioActualizado) {
            return next(new AppError('No se pudo actualizar el espacio', 500));
        }

        // Eliminar la reserva
        await reserva.deleteOne();

        res.status(200).json({
            status: 'Exitoso',
            message: 'Reserva cancelada correctamente'
        });
    } catch (error) {
        next(error);
    }
};