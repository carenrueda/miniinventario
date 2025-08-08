import { Router } from 'express';
import { 
    crearProducto, 
    listarProductos, 
    obtenerProducto, 
    modificarProducto, 
    eliminarProducto 
} from '../controllers/productos.controller.js';

const router = Router();

router.post('/', crearProducto);
router.get('/', listarProductos);
router.get('/:id', obtenerProducto);
router.put('/:id', modificarProducto);
router.delete('/:id', eliminarProducto);

export default router;
