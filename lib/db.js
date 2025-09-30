
import mongoose from "mongoose";
const db_connect = async function () {
    try {
        const connectionDB = await mongoose.connect(process.env.Mongodb_uri);
        console.log("mongodbConnect with mongoose successful");
    } catch (err){
     console.log("mongodb_connect error",err)
    }

}
export default db_connect;