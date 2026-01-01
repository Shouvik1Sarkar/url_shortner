import jwt from "jsonwebtoken";
import User from "../models/user.models.js";

async function checkAuthBeforeLogIn(req, res, next) {
  const token = req.cookies?.uid;
  console.log("TOKEN: ", token);
  const user_id = jwt.verify(token, "Shhhhhhh");
  console.log("userid: ", user_id);

  const user = await User.findById({ _id: user_id._id });
  console.log("USER", user);
  req.user = user;
  next();
}
export { checkAuthBeforeLogIn };
