import { Request, Response } from "express";
import { prism } from "../models/user";
import { Comparar, Contraseña } from "../services/password.service";
import { Token } from "../services/auth.service";

export var Register=async(req:Request,res:Response)=>{
    console.log("Ichio aoba dice:",req.body);
    const{email,password}=req.body
    
    if (!password || !email) {
         res.json({message:"Pibe,Hace el formulario"})
    }
    try {
     var HashContra=await Contraseña(password)
     console.log("COntrasñea creada");
     
    const user =await prism.user.create(
    { data:{
        email:email,
        password:HashContra,
    }})
    console.log("USUARio cereadno..");
    
    if (!user) {
      return  res.json({message:"algo no funciono disculpta"}).status(500)
    }
    console.log("Usuario creado!!");
    
    const Toke=await Token(user)
    
    if (Toke==undefined) {
        console.log(Toke);
        console.log("Hay un error");
        
        return res.json({message:"Hay un error"})
    }
    console.log("Token creado");
    
    res.status(200).json({message:Toke})
    return console.log("Todo bien!!",Toke);
    
    } catch (error) {
       return res.json({message:`${error}pibe hoal`})
    }
    
}
export var login=async(req:Request,res:Response)=>{
    const {password,email}=req.body
    console.log("Variabes bien");
    
    if (!password || !email) {
        return res.json({message:"Pibe,Hace el formulario"})
    }
    try {
        console.log("Haciendo el usuario...o buscado..yo que se");
        
      const usuario = await prism.user.findUnique({
        where: {
        email
        },
    });
    console.log("Validando cosas...");
    
    if (!usuario) {
        return res.json({message:"HOLA"})
    }
    console.log("Comparando contras...");
    
    var COmparado=await Comparar(password,usuario!.password)
    if (!COmparado) {
        return res.json({message:"Hola,Contraseña incorrecta.Intentalo de nuevo 7w7"})
    }
    console.log("me dieron el visto bueno...wooop,ahora el token");
    
    var token=await Token(usuario)
    res.status(200).json({message:token})
    console.log(token);
      
    console.log("Token servido B)");
    
    } catch (error) {
      return  res.json({message:error})
    }
    
}