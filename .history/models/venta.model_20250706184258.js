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
            
        }
    ]

})