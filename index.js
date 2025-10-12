import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookie_perser from "cookie-parser";
import db_connect from "./lib/db.js";
import {authRouter} from "./route/authRoute.js";
import userRoute from "./route/userRoute.js";

dotenv.config();
const port = process.env.PORT ||8000;
const app = express();
app.use(cors({
    origin:['http://localhost:5173','https://playloopproject.vercel.app'],
    credentials:true
}));
app.use(express.json());
app.use(cookie_perser());

app.use("/api/auth",authRouter)
app.use("/api",userRoute)


app.get("/",(req, res) => {
    res.send("server successfull runing");
})


app.listen(port, () => {
    console.log('server runing on this port', port)
    db_connect();
})