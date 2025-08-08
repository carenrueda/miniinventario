import { Router } from 'express';
import {
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
} from "../controllers/clientes.controller.js";
import { validarCampos } from "../validarCampos.js";
import { validarJWT } from "../validarJWT.js";
import { validacionesCliente } from "../helpers/validators.js";

const router = Router();

router.post("/", [validarJWT, ...validacionesCliente, validarCampos], crearCliente);
router.get("/", validarJWT, listarClientes);
router.get("/:id", validarJWT, obtenerCliente);
router.put("/:id", validarJWT, modificarCliente);
router.delete("/:id", validarJWT, eliminarCliente);

export default router;