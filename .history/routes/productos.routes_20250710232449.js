import { Router } from "express";
import { check } from "express-validator";

import{
    crearProducto,
    listarProductos,
    obtenerProducto,
    modificarProducto,
    eliminarProducto
} from"../controllers/productos.controller.js";
import { validarCampos } from "../validarCampos.js";
import{ validarJWT} from "../validarJWT.js";

const router=Router();

router.post(
    "/",
    [
        validarJWT,
        check("nombre","El nombre es obligatorio").not().isEmpty(),
        check("categoria","la categoria es obligatoria").not().isEmpty(),
        check("cantidad","la cantidad debe ser un numero").isNumeric(),
        check("precio","el precio debe ser un numero").isNumeric(),
        validarCampos
        ],
        crearProducto
);
