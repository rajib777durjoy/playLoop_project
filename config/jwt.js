import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const genToken = async (userInfo) => {
    const {userName,email}=userInfo;
    const token = await jwt.sign({ userName, email }, process.env.SECRET_TOKEN_KEY, {
        expiresIn: "24h",
    })
    return token
}
export const verifyToken = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).send({ message: 'no token found' })
        }
        jwt.verify(token, process.env.SECRET_TOKEN_KEY, (error, decoded) => {
            if (error) return res.status(403).send({ message: "Invalid token" });
            req.user = decoded;
        })
        next()

    } catch (error) {
        return error;
    }
}