import { Router } from "express";
import { registrar, login } from "../controllers/autenticador.controller.js";
import { validarCampos } from "../validarCampos.js";
import { validacionesRegistro, validacionesLogin } from "../helpers/validators.js";

const router = Router();

router.post("/registro", validacionesRegistro, validarCampos, registrar);
router.post("/login", validacionesLogin, validarCampos, login);

export default router;