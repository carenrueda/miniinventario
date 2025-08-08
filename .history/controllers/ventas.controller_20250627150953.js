import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";


//crear venta 

const registrarVenta = async (req, res) =>{
    try{
        const {cliente, productos} = req.body;

        let total = 0;
        const productosProcesados = []
    }
}