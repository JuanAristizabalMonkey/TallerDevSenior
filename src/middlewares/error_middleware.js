const manejarErrores = (err, req, res, next) => {

    if (err.esOperacional) {
        return res.status(err.estadoCodigo).json({
            status: err.estado,
            message: err.mensaje
        });
    }

    // ValidationError Mongoose
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors)
            .map(val => val.message)
            .join(', ');

        return res.status(400).json({
            status: 'error',
            message: messages
        });
    }

    // CastError (ID inválido)
    if (err.name === 'CastError') {
        return res.status(400).json({
            status: 'error',
            message: `ID inválido: ${err.value}`
        });
    }

    console.error('Error NO controlado:', err);

    return res.status(500).json({
        status: 'error',
        message: 'Error Interno del Servidor'
    });
};

export default manejarErrores;