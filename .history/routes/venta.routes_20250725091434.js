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
import { validarJWT } from '../validarJWT.js';

const router = Router();

router.post('/', [validarJWT, ...validacionesVenta, validarCampos], registrarVenta);
router.get('/', validarJWT, listarVentas);
router.get('/:id', validarJWT, obtenerVenta);
router.get('/cliente/:id', validarJWT, ventasCliente);
router.get('/reporte/productos', validarJWT, ventasPorProducto);

export default router;
