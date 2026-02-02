import bcrypt from 'bcrypt'
var Numero_de_Saltos_8w8=10
export async function Contraseña(params:string):Promise<string> {
   var contraseña=await bcrypt.hash(params,Numero_de_Saltos_8w8);
   return contraseña
}
export async function Comparar(params:string,hash:string):Promise<boolean> {
   var bcry=await bcrypt.compare(params,hash)
   return bcry
}
