import Cliente from "../models/cliente.model.js";
import { successResponse, errorResponse, notFoundResponse } from "../helpers/responses.js";
import { isValidObjectId } from "../helpers/database.js";

const crearCliente = async (req, res) => {
    try {
        const cliente = new Cliente(req.body);
        await cliente.save();
        successResponse(res, { cliente }, 201);
    } catch (error) {
        errorResponse(res, "Error al crear cliente", 500, error);
    }
};

const listarClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find({ estado: true });
        successResponse(res, { clientes });
    } catch (error) {
        errorResponse(res, "Error al listar clientes", 500, error);
    }
};

const obtenerCliente = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Cliente");
        }
        
        const cliente = await Cliente.findById(req.params.id);
        if (!cliente) return notFoundResponse(res, "Cliente");
        
        successResponse(res, { cliente });
    } catch (error) {
        errorResponse(res, "Error al obtener cliente", 500, error);
    }
};

const modificarCliente = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Cliente");
        }

        const cliente = await Cliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!cliente) return notFoundResponse(res, "Cliente");
        
        successResponse(res, { cliente });
    } catch (error) {
        errorResponse(res, "Error al modificar cliente", 500, error);
    }
};

const eliminarCliente = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Cliente");
        }

        const cliente = await Cliente.findByIdAndUpdate(
            req.params.id, 
            { estado: false }, 
            { new: true }
        );
        
        if (!cliente) return notFoundResponse(res, "Cliente");
        
        successResponse(res, { msg: "cliente eliminado", cliente });
    } catch (error) {
        errorResponse(res, "Error al eliminar cliente", 500, error);
    }
};

export {
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
};
