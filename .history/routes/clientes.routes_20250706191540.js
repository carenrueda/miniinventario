//routes/clientes.routes.js

import { Router } from 'express';
import { check } from 'express-validator';
import{
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
} from "../controllers/clientes.controller.js";
import { validarCampos } from "../validarCampos.js";
import { validarJWT } from "../validar-jwt.js";