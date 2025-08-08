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
import { validarJWT } from "../validarJWT.js";

const router = Router();

router.post(
    "/",
    [
        validarJWT,
        check("nombre", "El nombre es obligatorio").not().isEmpty(),
        check("direccion","la direccion es obligatoria").not().isEmpty(),
        check("telefono","el telefono es obligatorio").not().isEmpty(),
        check("correo", "El correo no es valido").isEmail(),
        validarCampos
    ],
    crearCliente
);
router.get("/" , validarJWT, listarClientes);

router.get("/:id", validarJWT, obtenerCliente);

router.put("/:id", validarJWT, modificarCliente);

router.delete("/:id", validarJWT, eliminarCliente);

export default router;