import Usuario from "../models/usuario.model.js";
import bcryptjs from "bcryptjs";
import {generarJWT} from "../generarJWT.js";

const registrar = async (req, res) =>{
    const {nombre, email, password} = req.body;
    try{
        const existeUsuario = await Usuario.findOne({correo});
        if (existeUsuario) {
            return res.status(400).json({
                msg: "El correo ya existe"
            })
    }
    const usuario = new Usuario({ nombre, correo, password });

    //encriptar contraseña
    const salt = bcryptjs.genSaltSync();
    usuario.password = bcryptjs.hashSync(password, salt);
    await usuario.save();
    const token = generarJWT(usuario.id);

    res.status(201).json({
        usuario,
        token
    });
    } catch (error) {
        res.status(500).json({msg: "Error al registrar usuario", error});

    }
};

const login = async (req, res) =>{
    const {correo, password} = req.body;

    try {
        const usuario = await Usuario.findOne({correo});
        if (!usuario || !usuario.estado) {
            return res.status(400).json({
                msg: "Correo no existe o esta inactivo"
            });
        }
        const validPassword = bcryptjs.compareSync(password, usuario.password);
        if (!validPassword) {
            return res.status(400).json({
                msg: "Contraseña incorrecta"
            });
        }
        const token = generarJWT(usuario.id);
        res.json({usuario, token})
    } catch (error) {
        res.status(500).json({msg: "Error al iniciar sesión", error});
    }
};

export{
    registrar,
    login
}