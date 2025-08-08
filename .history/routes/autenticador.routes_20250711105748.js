//routes/auth.routes.js
import { Router } from "express";
import { check } from "express-validator";
import { registrar, login} from "../controllers/autenticador.controller.js";
import { validarCampos } from "../validarCampos.js";

const router = Router();

//registro

router.post(
    "/registro",
    [
        check("nombre", "El nombre es obligatorio").not().isEmpty(),
        check("correo","el correo no es valido").isEmail(),
        check("password","El password debe ser de al menos 6 caracteres").isLength({min:6}),
        validarCampos
    ],
    registrar
);
//login
router.post(
    "/login",
    [
        check("correo","el correo es obligatorio").isEmail(),
        check("password","el password es obligatorio").not().isEmpty(),
        validarCampos
    ],
    login
);

export default router;