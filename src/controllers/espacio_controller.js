import espacio from '../models/espacio_model.js';
import appError from '../utils/appError.js';

export const listarEspacios = async (req, res, next) => {
    try {
        const filtro = {};

        if (req.query.estado) {
            filtro.estado = req.query.estado;
        }
        const espacios = await espacio.find(filtro);

        res.status(200).json({
            status: 'Exitoso',
            results: espacios.length,
            data: espacios
        });
    }catch (error) {
        next(error);
    }
};

export const obtenerEspacio = async (req, res, next) => {
    try {
        const encontrarEspacio = await espacio.findById(req.params.id);

        if (!encontrarEspacio) {
            return next(new appError('Espacio no encontrado', 404));
        }
        res.status(200).json({
            status: 'Exitoso',
            data: encontrarEspacio
        });
    } catch (error) {
        next(error);    
    }
};


export const cambiarEstado = async (req, res, next) => {
    try {
        const {estado} = req.body;

        const espacioActual = await espacio.findById(req.params.id);

        if (!espacioActual) {
            return next(new appError('Espacio no encontrado', 404));
        }
        espacioActual.estado = estado;
        await espacioActual.save();

        res.status(200).json({
            status: 'Exitoso',
            message: 'Estado actualizado correctamente',
            data: espacioActual
        });

    } catch (error) {
        next(error);
    }
};

export const agregarEspacio = async (req, res, next) => {
    try {
        const nuevoEspacio = await espacio.create(req.body);

        res.status(201).json({
            status: 'Exitoso',
            data: nuevoEspacio
        });
    } catch (error) {
        next(error);
    }
};