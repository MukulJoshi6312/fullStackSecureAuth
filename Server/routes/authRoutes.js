import express from "express"
import { TestRouter,SignUp ,VerifyOtp,Login, VerifyToken, getUserData,passwordChange} from "../controllers/authControllers.js";

const authRouter = express.Router();

authRouter.get('/testRouter',TestRouter)
authRouter.post('/sign-up',SignUp)
authRouter.post('/verify-otp',VerifyOtp)
authRouter.post('/login',Login)
authRouter.get('/getUserData',VerifyToken,getUserData)
authRouter.post('/change-password',VerifyToken,passwordChange)

export default authRouter