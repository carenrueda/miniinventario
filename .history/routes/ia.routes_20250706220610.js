//routes/ia.routes.js
import { Router } from 'express';
import{
    generarDescripcion,
    recomendarPrecio,
    recomendarProductos
} from '../controllers/ia.controller.js';
import{ validarJWT} from "../validarJWT.js";

const router = Router();

router.post("/descripcion", validarJWT, generarDescripcion);
router.post("/precio", validarJWT, recomendarPrecio);
router.post("/productos", validarJWT, recomendarProductos);

export default router;