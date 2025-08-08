import { Router } from 'express';
import { 
    registrarVenta,
    listarVentas,
    obtenerVenta,
    ventasCliente,
    ventasPorProducto
} from '../controllers/ventas.controller.js';

const router = Router();

router.post('/', registrarVenta);
router.get('/', listarVentas);
router.get('/:id', obtenerVenta);
router.get('/cliente/:id', ventasCliente);
router.get('/reporte/productos', ventasPorProducto);

export default router;
