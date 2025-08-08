import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";


//crear venta 

const registrarVenta = async (req, res) => {
    try {
        const { cliente, productos } = req.body;

        let total = 0;
        const productosProcesados = [];


        for (const item of productos) {
            const productoDB = await producto.findById(item.producto);
            if (!productoDB) {
                return res.status(404).json({ message: `Producto no encontrado: ${item.producto}` });
            }

            total += productoDB.precio * item.cantidad;

            productosProcesados.push({
                producto: productoDB._id,
                cantidad: item.cantidad
            });
        }
        const venta = new venta({
            cliente,
            productos: productosProcesados,
            total
        });
        await venta.save();
        res.status(201).json(venta);
    } catch (error) {
        res.status(500).json({ msg: "Error al registrar venta", error });
    }
}

//listar todas las ventas

const listarVentas = async (req, res) => {
    try {
        const ventas = await venta.find()
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio")

        res.json(ventas);
    } catch (error) {
        res.status(500).json({ msg: "Error al listar ventas", error });
    }
};

//obtener venta por id  
const obtenerVenta = async (req, res) => {
    try {
        const venta = await venta.findById(req.params.id)
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio");
        if (!venta) return res.status(404).json({ message: "Venta no encontrada" });
        res.json(venta);
    } catch (error) {
        res.status(500).json({ msg: "Error al obtener venta", error });
    }
};

//reporte: ventas por cliente

const ventasProducto = async (req, res) => {
    try {
        const ventas = await venta.find({ cliente: idcliente })
            .populate("cliente", "nombre correo")
            .populate("productos.producto", "nombre precio");
        if (!ventas.lenght) {
            return res.status(404).json({ message: "No hay ventas para este cliente registradas" });
        }
        res.json(ventas);
    } catch (error) {
        res.status(500).json({ msg: "Error al obtener ventas por cliente", error });
    }
};

// reporte: ventas por producto

const ventasPorProducto = async (req, res) => {
    try {
        const ventas = await venta.find().populate("productos.producto", "nombre precio");

        const resume = {};

        ventas.forEach(venta => {
            ventas.productos.forEach(item => {
                const prod = item.producto;

                if (!prod || !prod._id || !prod.nombre || prod.precio == null) return;

                const id = prod._id.toString();
                const nombre = prod.nombre;
                const cantidad = item.cantidad;
                const precio = prod.precio * item.cantidad;

                if (!resume[id]) {
                    resume[id] = {
                        producto: nombre,
                        cantidadVendida: 0,
                        totalGenerado: 0
                    };
                }

                resumen[id].cantidadVendida +=cantidad
                resumen[id].totalGenerado += precio;

            })
        });

        const resultado = Object.values(resumen);
        res.json(resultado);

    } catch (error) {
        console.error( "error real:", error);
        res.status(500).json({ msg: "Error al generar reporte por producto", error: error.message });
        

}
};

export{
    ventasPorCliente,
    ventasPorProducto,
    registrarVenta,
    listarVentas,
    obtenerVenta


}