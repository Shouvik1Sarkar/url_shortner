import User from "../models/user.models.js";
import jwt from "jsonwebtoken";

async function handleSignUp(req, res) {
  const { name, email, password } = req.body;

  const create_user = await User.create({ name, email, password });
  if (!create_user) {
    return res.status(501).json({ error: "USER not created" });
  }
  return res.status(201).json({
    msg: "User Created",
    user: create_user,
  });
}
async function handleLogIn(req, res) {
  const { email, password } = req.body;

  const find_user = await User.findOne({ email, password });
  if (!find_user) {
    return res.status(501).json({ error: "USER not found" });
  }

  const uid = jwt.sign(
    { _id: find_user._id, email: find_user.email },
    "Shhhhhhh"
  );
  res.cookie("uid", uid);
  return res.status(201).json({
    msg: "User found",
    user: find_user,
  });
}
export { handleSignUp, handleLogIn };
