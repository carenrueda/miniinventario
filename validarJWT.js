import jwt from "jsonwebtoken";
import Usuario from "./models/usuario.model.js";
import { errorResponse } from "./helpers/responses.js";

const validarJWT = async (req, res, next) => {
    const token = req.header('x-token');
    if (!token) {
        return errorResponse(res, 'No hay token en la petición', 401);
    }
    try {
        const { uid } = jwt.verify(token, process.env.SECRETORPRIVATEKEY);
        const usuario = await Usuario.findById(uid);
        if (!usuario || !usuario.estado) {
            return errorResponse(res, "Token no válido - Usuario no encontrado o inactivo", 401);
        }
        req.usuario = usuario;
        next();
    } catch (error) {
        return errorResponse(res, 'Token no válido - Error de verificación', 401);
    }
};

export { validarJWT };
