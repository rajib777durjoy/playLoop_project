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
        ref: "channels"
    },
    resetOtp:{type:String},
    otpExpires:{type:Date},
    isOtpVerifed:{type:Boolean,default:false}
 },{timestamps:true});

 const Users = mongoose.model("users",userSchema);
 export default Users;