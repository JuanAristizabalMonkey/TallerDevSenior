import dotenv from 'dotenv';
import app from './app.js';
import conectarDB from './src/config/bd.js';

dotenv.config();
conectarDB();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
