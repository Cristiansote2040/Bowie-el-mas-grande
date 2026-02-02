import express from 'express'
import { config } from 'dotenv'
import Comprobacion, { Delete, getid, Put, Todoslosdatos } from '../controllers/usersController'
import { get } from 'http'
config()
var Ruta=express.Router()
Ruta.get('/',Comprobacion,Todoslosdatos)
Ruta.delete('/:id',Comprobacion,Delete)
Ruta.put('/:id',Comprobacion,Put)
Ruta.get('/:id',Comprobacion,getid)

export default Ruta