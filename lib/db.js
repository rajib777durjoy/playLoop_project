import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();
const db_connect = async function () {
    try {
        const connectionDB = await mongoose.connect(process.env.Mongodb_URI);
        console.log("mongodbConnect with mongoose successful");
    } catch (err){
     console.log("mongodb_connect error",err)
    }

}
export default db_connect;