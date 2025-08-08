import { Router } from 'express';
import { 
    crearProducto, 
    listarProductos, 
    obtenerProducto, 
    modificarProducto, 
    eliminarProducto 
} from '../controllers/productos.controller.js';
import { validarCampos } from '../validarCampos.js';
import { validacionesProducto } from '../helpers/validators.js';
import { validarJWT } from '../validarJWT.js';

const router = Router();

router.post('/', [validarJWT, ...validacionesProducto, validarCampos], crearProducto);
router.get('/', validarJWT, listarProductos);
router.get('/:id', validarJWT, obtenerProducto);
router.put('/:id', [validarJWT, ...validacionesProducto, validarCampos], modificarProducto);
router.delete('/:id', validarJWT, eliminarProducto);

export default router;