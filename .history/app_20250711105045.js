import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Importaciones corregidas (nombres exactos)
import clientesRoutes from './routes/clientes.routes.js';
import productosRoutes from './routes/productos.routes.js';
import ventasRoutes from './routes/venta.routes.js';
import iaRoutes from './routes/ia.routes.js';
import autenticador from './routes/autenticador.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Rutas corregidas
app.use('/api/auth', autenticador);
app.use('/api/clientes', clientesRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/venta', ventasRoutes);
app.use('/api/ia', iaRoutes);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a la base de datos'))
    .catch((err) => console.error('Error al conectar a la base de datos:', err));

app.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en el puerto ${process.env.PORT}`);
});