import express from "express";
import upload from "../Middlewere/multer.js";
import {googleAuth, resetPassword, sendOtp, signIn, signOut, signUp, verifyOtp } from "../controller/authController.js";

export const authRouter= express.Router();
authRouter.post('/signup',upload.single("photoUrl"),signUp);
authRouter.post('/signin',signIn);
authRouter.get('/signout',signOut);
authRouter.post('/Authgoogle',googleAuth);
authRouter.post('/sendOtp',sendOtp)
authRouter.post('/verifyOtp',verifyOtp)
authRouter.post('/resetpassword',resetPassword)
