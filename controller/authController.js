import upload_image_cloudinary from "../config/cloudinary";
import Users from "../lib/userModel";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/jwt";

export const signUp = async (req, res) => {
    try {
        const { userName, email, password } = req.body;
        let photoUrl;
        if (req.file) {
            photoUrl = await upload_image_cloudinary(req.file.path)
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

        const token = await genToken({ userName, email });

        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        })
    } catch (err) {
        console.log(err)
    }
}

export const signIn = async (req, res) => {
    try {
        const {email,password}= req.body;

        const existUser = await Users.findOne({ email });
        if (!existUser){
            return res.status(400).send({ message: "user is Not found" })
        }
        const matchPassword= await bcrypt.compare(password,existUser.password)
        if(!matchPassword){
            return res.status(400).send({message:'Incorrect Password'})
        }
        const token = await genToken({ userName, email });

        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        })
    } catch (err) {
      return res.status(500).send({message:`signIn error_ ${err}`})
    }
}

export const signOut = async (req, res) => {
    try {
        await res.clearCookie("token")
        return res.status(200).send({ message: 'signOut successfull' })
    } catch (err) {

    }
}