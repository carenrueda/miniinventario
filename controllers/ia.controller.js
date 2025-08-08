import { model } from "../geminiClient.js";
import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";
import mongoose from "mongoose";
import { successResponse, errorResponse, notFoundResponse } from "../helpers/responses.js";
import { isValidObjectId } from "../helpers/database.js";

const generarDescripcion = async (req, res) => {
    const { nombre, categoria } = req.body;

    if (!nombre || !categoria) {
        return errorResponse(res, "Nombre y categoría son requeridos", 400);
    }

    const prompt = `Genera una breve y atractiva descripción para un producto de "${nombre}" de la categoría "${categoria}".`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        successResponse(res, { descripcion: text });
    } catch (error) {
        console.error("Error al generar descripción", error);
        errorResponse(res, "Error al generar descripción con IA", 500, error);
    }
};

const recomendarPrecio = async (req, res) => {
    const { nombre, categoria } = req.body;

    if (!nombre || !categoria) {
        return errorResponse(res, "Nombre y categoría son requeridos", 400);
    }

    const prompt = `¿Cuál podría ser un precio competitivo en el mercado para un producto como "${nombre}" de la categoría "${categoria}"? Responde solo con el número en pesos`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        successResponse(res, { precioSugerido: text });
    } catch (error) {
        console.error("Error al recomendar precio:", error);
        errorResponse(res, "Error al recomendar precio con IA", 500, error);
    }
};

const recomendarProductos = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        return notFoundResponse(res, "Cliente");
    }

    try {
        const ventas = await venta.find({ cliente: new mongoose.Types.ObjectId(id) })
                                .populate("productos.producto");

        if (!ventas.length) {
            return notFoundResponse(res, "Compras registradas para este cliente");
        }

        const productosComprados = ventas
            .flatMap(v => v.productos.map(p => p.producto))
            .filter(p => p && p.nombre && p.categoria);

        if (!productosComprados.length) {
            return notFoundResponse(res, "Productos comprados por el cliente");
        }

        const nombresComprados = productosComprados.map(p => p.nombre).join(", ");
        const categorias = [...new Set(productosComprados.map(p => p.categoria))].join(",");

        const productosDisponibles = await producto.find();
        const nombresDisponibles = productosDisponibles.map(p => p.nombre).join(", ");

        const prompt = `
        El cliente ha comprado los siguientes productos: ${nombresComprados} (categorías: ${categorias}).
        Estos son todos los productos que existen en el sistema: ${nombresDisponibles}.
        Sugiérele 3 productos de los disponibles que no haya comprado aún y que podrían interesarle.
        Solo responde con los nombres, separados por coma, sin explicación.`.trim();

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textoIA = response.text();

        const nombresRecomendados = textoIA
            .split(",")
            .map(n => n.trim().toLowerCase())
            .filter(n => n !== "");

        const recomendacionesFinales = productosDisponibles.filter(p =>
            nombresRecomendados.includes(p.nombre.toLowerCase()) &&
            !productosComprados.some(pc => pc._id.equals(p._id))
            .slice(0, 3));

        if (!recomendacionesFinales.length) {
            return notFoundResponse(res, "Recomendaciones válidas");
        }

        successResponse(res, { recomendaciones: recomendacionesFinales });

    } catch (error) {
        console.error("Error al generar recomendaciones", error?.message || error);
        errorResponse(res, "Error al generar recomendaciones de IA", 500, error?.message || "sin detalles");
    }
};

export {
    generarDescripcion,
    recomendarPrecio,
    recomendarProductos
};