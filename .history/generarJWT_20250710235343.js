import jwt from "jsonwebtoken";

const generarJWT=(uid = "")=>{
    return new Promise((resolve, reject)=>{
        const payload = {uid};
        jwt.sign(payload,process.env.SECRETORPRIVATEKEY
    }
}