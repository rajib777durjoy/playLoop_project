import express from "express";
import cors from "cors";
import cookie_perser from "cookie-parser";
import dotenv from "dotenv";
import db_connect from "./lib/db.js";
import authRouter from "./route/authRoute.js";

dotenv.config();
const port = process.env.PORT ||8000;
const app = express();
app.use(cors({
    origin:['http://localhost:5173'],
    credentials:true
}));
app.use(express.json());
app.use(cookie_perser());

app.get("/",(req, res) => {
    res.send("server successfull runing");
})
app.use("/api/auth",authRouter)

app.listen(port, () => {
    console.log('server runing on this port', port)
    db_connect();
})