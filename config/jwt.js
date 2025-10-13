import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const genToken = async (userInfo) => {
    const {userId}=userInfo;
    console.log('JWT_userId',userId)
    const token = jwt.sign({userId}, process.env.SECRET_TOKEN_KEY, {
        expiresIn: "1d",
    })
    return token
}
