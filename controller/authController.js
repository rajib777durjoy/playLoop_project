import upload_image_cloudinary from "../config/cloudinary.js";
import Users from "../lib/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/jwt.js";
import sendMail from "../config/sendMail.js";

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

        const token = await genToken({userId:user._id});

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
        const token = await genToken({userId:existUser._id});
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
    try {

        const { userName, email, photoUrl } = req.body;
        console.log("body",req.body)
        let googlePhoto = photoUrl;
        const user = await Users.findOne({email});
      
        if (!user) {
           const result= await Users.create({ userName, email, photoUrl: googlePhoto })
           console.log("result::",result)
            console.log('user_id_if:',result?._id);
           const token = await genToken({userId:result?._id});
            console.log("token_if::",token)
            return res.cookie("token",token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        }).send(result)

        } else {
            if (!user.photoUrl && googlePhoto) {
                user.photoUrl = googlePhoto;
                await user.save()
            }
        }
        
        
        const token = await genToken({userId:user._id});
        console.log('token::',token)
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000,
        }).send(user)
    } catch (err) {
        res.status(404).send(err)
    }

}



export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await Users.findOne({ email })
        if (!user) {
            return res.status(400).send({ message: "user is not found" })
        }
        const otp = await Math.floor(1000 + Math.random() * 9000).toString();
            user.resetOtp = otp,
            user.otpExpires = Date.now() + 5 * 60 * 1000,
            user.isOtpVerifed = false

        await user.save()
        await sendMail(email, otp)

        return res.status(200).send({ message: 'otp send successfully' })
    } catch (err) {
        return res.status(500).send({ message: `otp send error ${err}` })
    }
}

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await Users.findOne({ email })
        if (!user || user.resetOtp != otp || user.otpExpires < Date.now()) {
            return res.status(400).send({ message: 'Invalid OTP' })
        }
        user.resetOtp = undefined,
            user.otpExpires = undefined,
            user.isOtpVerifed = true
        await user.save()
        return res.status(200).send({ message: "OTP verify successfully" })
    } catch (err) {
        return res.status(500).send({ message: `OTP send error ${err}` })
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await Users.findOne({ email })
        if (!user || !user.isOtpVerifed) {
            return res.status(400).send({ message: "OTP verification required" })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        user.password = hashPassword,
            user.isOtpVerifed = false
        await user.save()
        return res.status(200).send({ message: "password reset successfully" })
    } catch (err) {
        return res.status(500).send({ message: `reset password error ${err}` })
    }
}
