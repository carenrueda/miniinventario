//routes/auth.routes.js
import { Router } from "express";
import { check } from "express-validator";
import { registrar, login} from "../controllers/autenticador.controller.js";
import { validarCampos } from "../validarCampos";

const router = Router();

//registro

router.post(
    "/registro",
)