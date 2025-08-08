//model/venta.model.js

import mongoose from "mongoose";

const VentaSchema = new mongoose.Schema({
    cliente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Cliente",
        required:true
    },
    productos:[
        {
            producto:{
                type: mongoose.Schema.Types.ObjectId,
                ref: "Producto",
                required:true
            },
            cantidad:{
                type:Number,
                required:true
            }
        }
    ],
    total:{
        type:Number,
        required:true
    },
    fecha:{
        type:Date,
        default:Date.now
    }

});

export default mongoose.model("Venta", VentaSchema);