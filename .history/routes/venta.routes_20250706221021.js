//routes/ventas.routes.js

import { Router } from "express";

import{
    registrarventa,
    listarVentas,
    obtenerVenta,
    ventasPorCliente,
    ventasPorProducto
} from "../controllers/venta.controller.js";