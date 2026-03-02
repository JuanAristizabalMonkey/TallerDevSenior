class appError extends Error {
    constructor(mensaje, estadoCodigo = 500) {
        super(mensaje);
        this.mensaje = mensaje;
        this.estadoCodigo = estadoCodigo;
        this.estado = 'error';
        this.esOperacional = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default appError;