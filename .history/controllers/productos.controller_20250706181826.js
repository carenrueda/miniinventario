//controllers/productos.controller.js

import Producto from ".../models/producto.model.js"

//crear producto

const crearProducto = async (req, res) =>{
    try{
        const producto = new Producto(req.body);
        await producto.save();
        res.status(201).json(producto);
    } catch(error){
        res.status(500).json({message: "Error al crear producto",error});
    }
};

//listar productos

const listarProductos = async (req, res) =>{
    try{
        const productos = await Producto.find({estado:true});
        res.json(productos);
    } catch(error){
        res.status(500).json({message: "Error al listar productos",error});
    }
};

//obtener producto por ID
const obtenerProducto = async (req, res) =>{
    try{
        const producto = await Producto.findById(req.params.id);
        if(!producto) return res.status(404).json({message: "Producto no encontrado"});
        res.json(producto);
    } catch(error){
        res.status(500).json({message: "Error al obtener producto",error});
    }
};

//modificar producto

const modificarProducto = async (req, res) =>{
    try{
        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!producto) return res.status(404).json({message: "Producto no encontrado"});
        res.json(producto);
    } catch(error){
        res.status(500).json({message: "Error al modificar producto",error});
    }
};

//eliminar producto (cambia estado)

const eliminarProducto = async (req, res) =>{
    try{
        const producto = await Producto.findByIdAndUpdate(req.params.id, {estado: false}, {new: true});
        if(!producto) return res.status(404).json({message: "Producto no encontrado"});
        res.json({msg: "Producto eliminado",producto});
    } catch(error){
        res.status(500).json({message: "Error al eliminar producto",error});
    }
};

export{
    crearProducto,
    listarProductos,
    obtenerProducto,
    modificarProducto,
    eliminarProducto
}