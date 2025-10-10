import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const genToken = async (userInfo) => {
    const {email}=userInfo;
    const token = jwt.sign({email}, process.env.SECRET_TOKEN_KEY, {
        expiresIn: "1d",
    })
    return token
}
