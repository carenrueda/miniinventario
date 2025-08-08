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
                return res.status(404).json({message:   `Producto no encontrado: ${item.producto} });
        }
    }
}