import express, { NextFunction, Request, Response, Router } from 'express'
import  Jwt  from 'jsonwebtoken'
import { Eliott } from '../services/auth.service'
import { config } from 'dotenv'
import { prism } from '../models/user'
import { Contraseña } from '../services/password.service'
config()
var Comprobacion= async(req:Request,res:Response,next:NextFunction)=> {
    console.log("Hola");
    
    var AuthEltio=req.headers['authorization']
    if (!AuthEltio) {
        return res.status(400).json({message:"Pibe,No te registraste o no te logeaste.Hacelo,pibe B|"})
    }    
    var Token=AuthEltio && AuthEltio.split('')[1]
    try {
        Token &&  await Jwt.verify(Token,Eliott, function(err:any, decoded:any) {
        next()
        });
    } catch (error) {
       return res.json({message:error})
       
}}
export var Todoslosdatos=async(req:Request,res:Response)=> {
    try {
    console.log("empezando");

    var Todo=await prism.user.findMany()
    console.log("Datos completados");
    res.status(200).json(Todo)
    console.log(Todo);
    
    } catch (error) {
       return res.json({message:error})
        
    }
    
    
}
export var Delete=async(req:Request,res:Response)=> {
    console.log(req.params);
    var Numero=parseInt(req.params.id)
    console.log(Numero);
    try {
    var Todo=await prism.user.delete({
        where:{id:Numero}
    })
    console.log(Todo)
    res.json(Todo) 
    } catch (error) {
       return res.json({message:error})
    }
}
export var Put = async(req:Request,res:Response)=> {
    console.log(req.params);
    console.log("pARMS");

    const {email,password}=req.body
    var Numero=parseInt(req.params.id)
        if (!Numero) {
            return console.log("no hay numero!!!");
               
    }
    console.log("Parametrso lsitos");
    
    console.log(Numero);
    try {
    const Eubata:any ={ ...req.body }
    console.log("Copiado");
    
    if (email && password ) {
        console.log("Que...hacendo validancion");
        
        Eubata.email=email
        console.log("Hsaciendo password");
        var Hash=await Contraseña(password)
        Eubata.password=Hash
        console.log("Salio la validadcion y la contrasñea");

    }
    console.log("Acutalizando");
    var Todo=await prism.user.update({
        where: {
            id:Numero,
          },
        data:Eubata
    })
    console.log("Temriando");
    console.log(Todo)
    res.json(Todo) 
    console.log("lito pibe");
    
    } catch (error) {
      return  res.json({message:error})
    }
}
export var getid = async(req:Request,res:Response)=> {
    console.log(req.params);
    var Numero=parseInt(req.params.id)
    console.log(Numero);
    try {
    const Eubata:any ={ ...req.body }
    var Todo=await prism.user.findUnique({
        where:{id:Numero}
    })
    console.log(Todo)
    res.json(Todo) 
    } catch (error) {
        return res.json({message:error})
    }
}
export default Comprobacion