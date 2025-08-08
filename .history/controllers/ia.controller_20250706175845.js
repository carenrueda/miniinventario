//controllers/ia.controllers.js

import { model } from "../geminiClient.js";
import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";
import mongoose from "mongoose";


//descrpcion automatica 

const generarDescripcion = async (req, res) => {
    const { nombre, categoria } = req.body;

    const prompt = `genera una breve y atractiva descripcion para un producto de "${nombre}" de la categoria "${categoria}".`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.data.content;
        const text = response.text();

        res.json({ descripcion: text });
    } catch (error) {
        console.error("Error al generar descripcion", error);
        res.status(500).json({ msg: "Error al generar descripcion con IA", error });
    }
};


//recomendacion de precio 

const recomendarPrecio = async (req, res) => {
    const { nombre, categoria, precio } = req.body;
    const prompt = `¿cual podria ser un precio competitivo en el mercado para un producto como "${nombre}" de la categoria "${categoria}"? responde solo con el numero en pesos`;
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ precioSugerido: text })
    } catch (error) {
        console.error("Error al recomendar precio:", error);
        res.status(500).json({ msg: "Error al recomendar precio con IA", error })
    }
};


//recomendacion de productos 

const recomendarProductos = async (req, res) => {
    const { id } = req.params;
    console.log("cliente recibido", id);

    try {
        const ventas = await venta.find({ cliente: new mongoose.Types.ObjectId(id) }).populate("productos.producto");

        if (!ventas.length) {
            return res.status(404).json({ msg: "el cliente no tiene compras registradas" });
        }

        //obtener productos comprados y filtrar los validos
        const productosComprados = ventas
            .flatMap(v => v.productos.map(p => producto))
            .filter(p => p && p.nombre && p.categoria);

        if (!productosComprados.length) {
            return res.status(404).json({ msg: "no se encontraron comprados por el cliente" });
        }
        //declarar primero los nombres y categorias 

        const nombresComprados = productosComprados.map(p => p.nombre).join(" ,");
        const categorias = [...new Set(productosComprados.map(p => p.categoria))].join(",");

        //obtener todos los productos de la base de datos 

        const productosDisponibles = await producto.find();
        const nombresDisponibles = productosDisponibles.map(p => p.nombre).join(" ,");

        //preparar el prompt

        const prompt = `
        el cliente ha comprado los siguientes productos: ${nombresComprados}(categorias: ${categorias}).
        Estos son todos los productos que existen en el sistema: ${nombresDisponibles}.
        sugierele 3 productos de los disponibles que no haya comprado aun y que podrian interesarle.
        solo responde con los nombres, separados por coma, sin explicacion.`.trim();

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textoIA = response.text();

        const nombresRecomendados = textoIA
            .split(",")
            .map(n => n.trim().tolowerCase())
            .filter(n => n !== "");

        const recomendacionesFinales = productosDisponibles.filter(p=>
            nombresRecomendados.includes(p.nombre.tolowerCase()) &&
            !productosComprados.some(pc => pc._id.equals(p._id))
        );

        if(!recomendacionesFinales.length){
            return res.status(404).json({msg: "no se encontraron recomendaciones validas."});
        }
        res.json({recomendaciones: recomendacionesFinales})

    } catch (error){
        console.error(" error al generar recomendaciones", error?.message || error);
        res.status(500).json({msg: "error al generar recomendaciones de IA", error:error?.message ||"sin detalles"});
    }
    
};

export{
    generarDescripcion,
    recomendarPrecio,
    recomendarProductos
};