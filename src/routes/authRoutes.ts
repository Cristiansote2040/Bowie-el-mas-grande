import  express  from "express";
import { login, Register } from "../controllers/authController";
var Router=express.Router()
Router.post('/register',Register)
Router.post('/login',login)
Router.get('/register',()=>{console.log("Register 7w7w");
})
Router.get('/login',()=>{console.log("Login");
})
export default Router

