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

