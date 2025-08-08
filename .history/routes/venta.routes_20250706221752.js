//routes/ventas.routes.js

import { Router } from "express";

import{
    registrarVenta,
    listarVentas,
    obtenerVenta,
    ventasPorCliente,
    ventasPorProducto
} from "../controllers/ventas.controller.js";
import { validarJWT } from "../validarJWT.js";

const router = Router();

router.post("/", validarJWT, registrarVenta);
router.get("/cliente/:idCliente", validarJWT, ventasPorCliente);
router.get("/reporte-productos", validarJWT, ventasPorProducto);
router.get("/", validarJWT, listarVentas);
router.get("/:idVenta", validarJWT, obtenerVenta);

export default router;
