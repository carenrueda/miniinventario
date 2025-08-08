import { Router } from 'express';
import { 
    registrarVenta,
    listarVentas,
    obtenerVenta,
    ventasCliente,
    ventasPorProducto
} from '../controllers/ventas.controller.js';
import { validarCampos } from '../validarCampos.js';
import { validacionesVenta } from '../helpers/validators.js';

const router = Router();

router.post('/', validacionesVenta, validarCampos, registrarVenta);
router.get('/', listarVentas);
router.get('/:id', obtenerVenta);
router.get('/cliente/:id', ventasCliente);
router.get('/reporte/productos', ventasPorProducto);

export default router;
