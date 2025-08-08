import Cliente from "../models/cliente.model.js";

const crearCliente = async (req, res) => {
    try {
        const cliente = new Cliente(req.body);
        await cliente.save();
        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al crear cliente", error});
    }
};

const listarClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find({estado: true});
        res.json(clientes);
    } catch (error) {
        res.status(500).json({message: "Error al listar clientes", error});
    }
};

const obtenerCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
        res.json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al listar cliente", error});
    }
};

const modificarCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
        res.json(cliente);
    } catch (error) {
        res.status(500).json({message: "Error al modificar cliente", error});
    }
};

const eliminarCliente = async (req, res) => {
    try {
        const cliente = await Cliente.findByIdAndUpdate(req.params.id, {estado: false}, {new: true});
        if (!cliente) return res.status(404).json({message: "Cliente no encontrado"});
        res.json({msg: "cliente eliminado", cliente});
    } catch (error) {
        res.status(500).json({message: "Error al eliminar cliente", error});
    }
};

export {
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
};
