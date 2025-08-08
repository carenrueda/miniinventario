import Producto from "../models/producto.model.js";
import { successResponse, errorResponse, notFoundResponse } from "../helpers/responses.js";
import { isValidObjectId } from "../helpers/database.js";

const crearProducto = async (req, res) => {
    try {
        const producto = new Producto(req.body);
        await producto.save();
        successResponse(res, { producto }, 201);
    } catch(error) {
        errorResponse(res, "Error al crear producto", 500, error);
    }
};

const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find({ estado: true });
        successResponse(res, { productos });
    } catch(error) {
        errorResponse(res, "Error al listar productos", 500, error);
    }
};

const obtenerProducto = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Producto");
        }

        const producto = await Producto.findById(req.params.id);
        if(!producto) return notFoundResponse(res, "Producto");
        
        successResponse(res, { producto });
    } catch(error) {
        errorResponse(res, "Error al obtener producto", 500, error);
    }
};

const modificarProducto = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Producto");
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        
        if(!producto) return notFoundResponse(res, "Producto");
        
        successResponse(res, { producto });
    } catch(error) {
        errorResponse(res, "Error al modificar producto", 500, error);
    }
};

const eliminarProducto = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Producto");
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id, 
            { estado: false }, 
            { new: true }
        );
        
        if(!producto) return notFoundResponse(res, "Producto");
        
        successResponse(res, { msg: "Producto eliminado", producto });
    } catch(error) {
        errorResponse(res, "Error al eliminar producto", 500, error);
    }
};

export {
    crearProducto,
    listarProductos,
    obtenerProducto,
    modificarProducto,
    eliminarProducto
};