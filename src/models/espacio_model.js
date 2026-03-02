import mongoose from 'mongoose';

const espacioEsquema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    tipo: {
        type: String,
        enum: ['SALA', 'ESCRITORIO', 'OFICINA'],
        required: true
    },
    precioPorHora: {
        type: Number,
        required: true,
        min: 0
    },
    estado: {
        type: String,
        enum: ['DISPONIBLE', 'OCUPADO', 'MANTENIMIENTO'],
        required: true
    },
    capacidad: {
        type: Number,
    }
}, {timestamps: true});

export default mongoose.model('Espacio', espacioEsquema);