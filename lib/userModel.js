 import mongoose from "mongoose";

 const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
    },
    email:{
        type :String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
    },
    photoUrl:{
        type:String,
        default:""
    },
    channel:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Channel"
    }
 });

 const Users = mongoose.model("user",userSchema);
 export default Users;