import express from "express";
import {
  handleSignUp,
  handleLogIn,
  handleLogOut,
} from "../controllers/user.controllers.js";

const userRouter = express.Router();
userRouter.route("/signup").post(handleSignUp);
userRouter.route("/login").post(handleLogIn);
userRouter.route("/logout").get(handleLogOut);

export default userRouter;
