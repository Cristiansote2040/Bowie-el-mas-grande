import  express  from "express";
import bodyParser from "body-parser";
import { config } from "dotenv";
import Router from "./routes/authRoutes";
import Ruta from "./routes/userRoutes";
config()
var app=express()
app.use(bodyParser.json())

app.use('/',Router)
app.use('/Post',Ruta,()=>{console.log("Entraste al post pibe");
})
app.listen(process.env.PORT,()=>{
    console.log(`Escuchando ala ${process.env.PORT} 7W7W`);
})