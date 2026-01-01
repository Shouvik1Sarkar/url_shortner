import express from "express";
import { handleSignUp, handleLogin } from "../controllers/user.controllers.js";
import { checkLoginAuth } from "../middleware/checkAuth.middleware.js";

const userRoutes = express.Router();

userRoutes.route("/signup").post(handleSignUp);
userRoutes.route("/login").post(handleLogin);

export default userRoutes;
