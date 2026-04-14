import config from "../config/config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";


const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized Access 1 " });
        }

        console.log("Passed 1")

        const decoded = jwt.verify(token, config.jwtSecret);
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized Access 2 " });
        }
        req.user = user;
        next();
        console.log("Passed 2")
    } catch (error) {
        console.error("Auth Middleware Error:", error);
        res.status(401).json({ message: "Unauthorized Access 3" });
    }
}

export default authMiddleware;