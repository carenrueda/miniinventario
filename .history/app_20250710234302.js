import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';


import clientesRoutes from './routes/clientes.routes.js';
import produtosRoutes from './routes/produtos.routes.js';
import ventasRoutes from './routes/ventas.routes.js';
import iaRoutes from './routes/ia.routes.js';
import authRoutes from './routes/auth.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/atenticador', authRoutes)
app.use('/api/clientes', clientesRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/ia', iaRoutes);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a la base de datos'))
    .catch((err) => console.error('Error al conectar a la base de datos:', err));

app.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en el puerto ${process.env.PORT}`)
})