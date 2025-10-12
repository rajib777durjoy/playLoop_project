import jwt from "jsonwebtoken";

export const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).send({ message: 'no token found' })
        }
        jwt.verify(token, process.env.SECRET_TOKEN_KEY, (error, decoded) => {
            if (error) return res.status(403).send({ message: "Invalid token" });
            req.userId = decoded.userId;
        })
        next()

    } catch (error) {
        return error;
    }
}