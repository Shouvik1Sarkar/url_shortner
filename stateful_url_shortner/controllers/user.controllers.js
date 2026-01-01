import User from "../models/user.models.js";
import { v4 as uuidv4 } from "uuid";
import { setId, getId } from "../services/login.services.js";

async function handleSignUp(req, res) {
  const { name, email, password } = req.body;
  const user = await User.create({
    name,
    email,
    password,
  });
  if (!user) {
    return res.status(501).json({ err: "User not created" });
  }
  return res.redirect("/login");
  // return res.status(201).json({ user });
}
async function handleLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({
    email,
    password,
  });
  if (!user) {
    return res.status(501).json({ err: "User not Found" });
  }

  const uid = uuidv4();
  // set to cookies

  res.cookie("uid", uid);
  setId(uid, user);
  // return res.render("home");
  return res.redirect("/home");
  // return res.status(201).json({ msg: "user found", user });
}

export { handleSignUp, handleLogin };
