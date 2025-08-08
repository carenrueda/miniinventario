//models/usuario.model.js

import mongoose from 'mongoose';

const Usuarioschema = new mongoose.Schema({
    nombre:{
        type:String,
        required:true
    },
    correo: {
        type:String,
        required:true,
        unique:true
    },
    password: {
        type:String,
        required:true
    },
    estado:{
        type:Boolean,
        default:true
    }
});

export default mongoose.model("Usuario", Usuarioschema);