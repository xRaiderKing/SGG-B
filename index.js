// Liberias
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';

// Conexión a la base de datos
import connectDB from './src/config/db.js';

// Rutas de los usuarios
import usuarioRoutes from './src/routes/usuarioRoutes.js'

// Cargar variables de entorno
dotenv.config();


const app = express();

// Midlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Conexión a la base de datos
connectDB();


app.use("/api/usuarios", usuarioRoutes);


// Iniciar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));

