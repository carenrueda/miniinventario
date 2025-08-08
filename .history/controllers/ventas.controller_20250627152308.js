import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";


//crear venta 

const registrarVenta = async (req, res) =>{
    try{
        const {cliente, productos} = req.body;

        let total = 0;
        const productosProcesados = [];
        

        for(const item of productos){
            const productoDB = await producto.findById(item.producto);
            if(!productoDB){
                return res.status(404).json({message: `Producto no encontrado: ${item.producto}` });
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
            res.status(500).json({msg: "Error al registrar venta", error});
            }
}

//listar todas las ventas

