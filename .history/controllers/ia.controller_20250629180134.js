//controllers/ia.controllers.js

import{model} from "../geminiClient.js";
import venta from "../models/venta.model.js";
import producto from "../models/producto.model.js";
import mongoose from "mongoose";


//descrpcion automatica 

const generarDescripcion = async (req, res) =>{
    const {nombre, categoria } =req.body;

    const prompt =""
}