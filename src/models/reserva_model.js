import mongoose from 'mongoose';

const reservaEsquema = new mongoose.Schema({
    espacio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Espacio',
        required: true
    }
    }, {timestamps: true});
    
export default mongoose.model('Reserva', reservaEsquema);