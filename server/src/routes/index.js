import {Router} from "express";

const router = Router();

// importing all the routes
import authRouter from "./auth.route.js";


// use of the routes
router.use("/auth", authRouter);



export default router;