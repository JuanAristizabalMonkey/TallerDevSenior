import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import espacioRoutes from './src/routes/espacio_routes.js';
import reservaRoutes from './src/routes/reserva_routes.js';
import manejarErrores from './src/middlewares/error_middleware.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/espacios', espacioRoutes);
app.use('/api/reservas', reservaRoutes);
app.use(manejarErrores);


export default app;