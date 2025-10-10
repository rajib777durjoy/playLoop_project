import express from "express";
import upload from "../Middlewere/multer.js";
import { googleAuth, signIn, signOut, signUp } from "../controller/authController.js";

export const authRouter= express.Router();
authRouter.post('/signup',upload.single("photoUrl"),signUp);
authRouter.post('/signin',signIn);
authRouter.get('/signout',signOut);
authRouter.post('/googleAuthentication',upload.single("photoUrl"),googleAuth)

