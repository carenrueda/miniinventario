//models/producto.model.js

import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    nombre:{
        type:String,
        required:true
    },
    categoria:{
        type:String,
        required:true
    },
    cantidad:{
        type:Number,
        required:true
    },
    precio:{
        type:Number,
        required:true
    },
    descripcion:{
        type:String
    },
    estado: {
        type:Boolean,
        default:true
    }
});

export default mongoose.model("Producto", productoSchema);