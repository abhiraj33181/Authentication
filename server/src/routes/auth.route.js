import {Router} from "express";
import { registerUser, getMe, loginUser, refreshToken, logoutUser, logoutAllSessions, verifyEmail } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = Router();


authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.get("/get-me", getMe);
authRouter.get("/refresh-token", refreshToken);
authRouter.get("/logout", logoutUser);
authRouter.get("/logout-all", logoutAllSessions);
authRouter.post('/verify-email', verifyEmail);

export default authRouter;