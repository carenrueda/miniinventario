import Usuario from "../models/usuario.model.js";
import bcryptjs from "bcryptjs";
import { generarJWT } from "../generarJWT.js";
import { successResponse, errorResponse } from "../helpers/responses.js";

const registrar = async (req, res) => {
    const { nombre, correo, password } = req.body;

    try {
        const existeUsuario = await Usuario.findOne({ correo });
        if (existeUsuario) {
            return errorResponse(res, "El correo ya existe", 400);
        }

        const usuario = new Usuario({ nombre, correo, password });

        const salt = bcryptjs.genSaltSync();
        usuario.password = bcryptjs.hashSync(password, salt);
        await usuario.save();

        const token = await generarJWT(usuario.id); 

        successResponse(res, { usuario, token }, 201);
    } catch (error) {
        errorResponse(res, "Error al registrar usuario", 500, error);
    }
};

const login = async (req, res) => {
    const { correo, password } = req.body;

    try {
        const usuario = await Usuario.findOne({ correo });
        if (!usuario || !usuario.estado) {
            return errorResponse(res, "Correo no existe o esta inactivo", 400);
        }

        const validPassword = bcryptjs.compareSync(password, usuario.password);
        if (!validPassword) {
            return errorResponse(res, "Contraseña incorrecta", 400);
        }

        const token = await generarJWT(usuario.id); 

        successResponse(res, { usuario, token });
    } catch (error) {
        errorResponse(res, "Error al iniciar sesión", 500, error);
    }
};

export {
    registrar,
    login
};
