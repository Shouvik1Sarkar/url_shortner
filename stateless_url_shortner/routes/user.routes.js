import express from "express";
import { handleSignUp, handleLogIn } from "../controllers/user.controllers.js";

const userRouter = express.Router();
userRouter.route("/signup").post(handleSignUp);
userRouter.route("/login").post(handleLogIn);

export default userRouter;
