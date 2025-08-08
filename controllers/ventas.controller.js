import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";
import { successResponse, errorResponse, notFoundResponse } from "../helpers/responses.js";
import { isValidObjectId } from "../helpers/database.js";

const registrarVenta = async (req, res) => {
    try {
        const { cliente, productos } = req.body;

        if (!isValidObjectId(cliente)) {
            return notFoundResponse(res, "Cliente");
        }

        let total = 0;
        const productosProcesados = [];

        for (const item of productos) {
            if (!isValidObjectId(item.producto)) {
                return notFoundResponse(res, `Producto con ID ${item.producto}`);
            }

            const productoDB = await producto.findById(item.producto);
            if (!productoDB) {
                return notFoundResponse(res, `Producto con ID ${item.producto}`);
            }

            total += productoDB.precio * item.cantidad;

            productosProcesados.push({
                producto: productoDB._id,
                cantidad: item.cantidad
            });
        }

        const nuevaVenta = new venta({
            cliente,
            productos: productosProcesados,
            total
        });

        await nuevaVenta.save();
        successResponse(res, { venta: nuevaVenta }, 201);
    } catch (error) {
        errorResponse(res, "Error al registrar venta", 500, error);
    }
};

const listarVentas = async (req, res) => {
    try {
        const ventas = await venta.find()
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio");

        successResponse(res, { ventas });
    } catch (error) {
        errorResponse(res, "Error al listar ventas", 500, error);
    }
};

const obtenerVenta = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return notFoundResponse(res, "Venta");
        }

        const ventaEncontrada = await venta.findById(req.params.id)
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio");
            
        if (!ventaEncontrada) return notFoundResponse(res, "Venta");
        
        successResponse(res, { venta: ventaEncontrada });
    } catch (error) {
        errorResponse(res, "Error al obtener venta", 500, error);
    }
};

const ventasCliente = async (req, res) => {
    try {
        const idcliente = req.params.id;
        
        if (!isValidObjectId(idcliente)) {
            return notFoundResponse(res, "Cliente");
        }

        const ventas = await venta.find({ cliente: idcliente })
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio");
            
        if (!ventas.length) {
            return notFoundResponse(res, "Ventas para este cliente");
        }
        
        successResponse(res, { ventas });
    } catch (error) {
        errorResponse(res, "Error al obtener ventas por cliente", 500, error);
    }
};

const ventasPorProducto = async (req, res) => {
    try {
        const ventas = await venta.find().populate("productos.producto", "nombre precio");

        const resumen = {};

        ventas.forEach(venta => {
            venta.productos.forEach(item => {
                const prod = item.producto;

                if (!prod || !prod._id || !prod.nombre || prod.precio == null) return;

                const id = prod._id.toString();
                const nombre = prod.nombre;
                const cantidad = item.cantidad;
                const precio = prod.precio * item.cantidad;

                if (!resumen[id]) {
                    resumen[id] = {
                        producto: nombre,
                        cantidadVendida: 0,
                        totalGenerado: 0
                    };
                }

                resumen[id].cantidadVendida += cantidad;
                resumen[id].totalGenerado += precio;
            });
        });

        const resultado = Object.values(resumen);
        successResponse(res, { reporte: resultado });

    } catch (error) {
        errorResponse(res, "Error al generar reporte por producto", 500, error);
    }
};

export {
    ventasCliente,
    ventasPorProducto,
    registrarVenta,
    listarVentas,
    obtenerVenta
};