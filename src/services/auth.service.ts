import jwt from "jsonwebtoken";
import { User } from "../models/user.interface";
import { config } from "dotenv";
config()

export var Eliott=process.env.JWT_SECRET?? "Defult elio emi"
export async function Token(User:User):Promise<string> {
    console.log(User);
    
 var Hola=await jwt.sign({email:User.email,id:User!.id},Eliott,{expiresIn:"1h"})
 return Hola
}
