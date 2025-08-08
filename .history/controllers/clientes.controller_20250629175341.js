//controllers/clientes.controllers.js

import cliente from "../models/cliente.model.js";

//crear cliente 

const crearCliente = async (req, res) =>{
    try {
        const cliente = new cliente(req.body);
        await cliente.save();
        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al crear cliente", error});
}
};

//listar clientes 
const listarClientes = async (req, res) =>{
    try {
        const clientes = await cliente.find({estado: true});
    } catch (error) {
        res.status(500).json({message: "Error al listar clientes", error});
        }
};

//listar clientes por id

const obtenerCliente = async (req, res) =>{
    try {
        const clientes = await cliente.findById(req.params.id);
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
        res.json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al listar cliente", error});
    }
};


//modificar cliente 

const modificarCliente = async (req, res) =>{
    try {
        const cliente = await cliente.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
            res.json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al modificar cliente", error});
    }
};


const eliminarCliente = async (req, res) =>{
    try {
        const cliente = await cliente.findByIdAndUpdate(req.params.id, {estado: false}, {new: true});
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
        res.json({msg: "cliente eliminado", cliente})
    }catch (error) {
        res.status(500).json({message: "Error al eliminar cliente", error});
    }
};

export{
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
}
