
import express from "express";
import { isAuth } from "../Middlewere/isAuth.js";
import getCurrentUser from "../controller/userController.js";

const userRoute = express.Router();

userRoute.get('/getuser',isAuth,getCurrentUser);

export default userRoute;