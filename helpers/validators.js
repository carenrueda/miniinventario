// helpers/validators.js
import { check } from "express-validator";

export const validacionesRegistro = [
    check("nombre", "El nombre es obligatorio").not().isEmpty(),
    check('correo', "el correo no es valido").isEmail(),
    check("password", "El password debe ser de al menos 6 caracteres").isLength({ min: 7 })
];

export const validacionesLogin = [
    check('correo', "el correo es obligatorio").isEmail(),
    check("password", "el password es obligatorio").not().isEmpty()
];

export const validacionesCliente = [
    check("nombre", "El nombre es obligatorio").not().isEmpty(),
    check("direccion", "la direccion es obligatoria").not().isEmpty(),
    check("telefono", "el telefono es obligatorio").not().isEmpty(),
    check('correo', "El correo no es valido").isEmail()
];

export const validacionesProducto = [
    check("nombre", "El nombre es obligatorio").not().isEmpty(),
    check("categoria", "La categoría es obligatoria").not().isEmpty(),
    check("cantidad", "La cantidad es obligatoria").isNumeric(),
    check("precio", "El precio es obligatorio").isNumeric()
];

export const validacionesVenta = [
    check("cliente", "El cliente es obligatorio").not().isEmpty(),
    check("productos", "Los productos son obligatorios").isArray({ min: 1 }),
    check("productos.*.producto", "El ID del producto es obligatorio").not().isEmpty(),
    check("productos.*.cantidad", "La cantidad es obligatoria").isInt({ min: 1 })
];