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

const router = Router();

router.post('/', validacionesProducto, validarCampos, crearProducto);
router.get('/', listarProductos);
router.get('/:id', obtenerProducto);
router.put('/:id', validacionesProducto, validarCampos, modificarProducto);
router.delete('/:id', eliminarProducto);

export default router;
