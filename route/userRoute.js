
import express from "express";
import { isAuth } from "../Middlewere/isAuth.js";
import getCurrentUser, { createChannel, getChannelData, updateChannel } from "../controller/userController.js";
import upload from "../Middlewere/multer.js";

const userRoute = express.Router();

userRoute.get('/getuser',isAuth,getCurrentUser);
userRoute.post('/createchannel',isAuth,upload.fields([{name:"avatar",maxCount:1},
    {name:"banner",maxCount:1}
]),createChannel)

userRoute.get('/getChannel',isAuth,getChannelData)

userRoute.post('/updateChannel',isAuth,upload.fields([{name:"avatar",maxCount:1},{name:"banner",maxCount:1}]),updateChannel)


export default userRoute;