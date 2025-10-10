import upload_image_cloudinary from "../config/cloudinary.js";
import Users from "../lib/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/jwt.js";

export const signUp = async (req, res) => {
    try {
        const { userName, email, password } = req.body;
        console.log("user data body:", req.body);
        let photoUrl;
        if (req?.file) {
            // console.log('photoUrl:::',req?.file)
            photoUrl = await upload_image_cloudinary(req?.file?.path)
        }
        const existUser = await Users.findOne({ email });
        if (existUser) {
            return res.status(400).send({ message: "user is already exist" })
        }
        if (!validator.isEmail(email)) {
            return res.status(400).send({ message: "Invalid Email" })
        }
        if (password.length < 8) {
            return res.status(400).send({ message: "Enter Strong Password" })
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const user = await Users.create({ userName, email, password: hashPassword, photoUrl })
        //  res.status(200).send({message:'user create successful'});
        //  console.log('user create::',user)

        const token = await genToken({ email });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        }).send(user)
    } catch (err) {
        console.log(err)
    }
}

export const signIn = async (req, res) => {
    try {
        const { email, password } = req?.body;
        // console.log("email signin::",email)
        // console.log("email signin::",password)
        const existUser = await Users.findOne({ email });
        if (!existUser) {
            return res.status(400).send({ message: "user is Not found" })
        }
        const matchPassword = await bcrypt.compare(password, existUser.password)
        if (!matchPassword) {
            return res.status(400).send({ message: 'Incorrect Password' })
        }
        console.log("matchPassword", matchPassword)
        const token = await genToken({ email });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        }).send(existUser);
        // console.log('token',token)
    } catch (err) {
        return res.status(500).send({ message: `signIn error_ ${err}` })
    }
}

export const signOut = async (req, res) => {
    try {
        await res.clearCookie("token")
        return res.status(200).send({ message: 'signOut successfull' })
    } catch (err) {

    }
}

export const googleAuth = async (req,res) => {
    try{

    const { userName, email, photoUrl } = req.body;
    let googlePhoto = photoUrl ;
    // if (photoUrl) {
    //     try {
    //    googlePhoto = await upload_image_cloudinary(photoUrl)

    //     } catch (err) {
    //      console.log("cloudinary upload failed")
    //     }
    // }

    const user = await Users.findOne({email});
    if(!user){
     await Users.create({userName,email,photoUrl:googlePhoto})
    }else{
        if(!user.photoUrl && googlePhoto){
         user.photoUrl = googlePhoto;
         await user.save()
        }
    }
     const token = await genToken({ email });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        }).send(user)
    }catch(err){
        res.status(404).send(err)
    }

}