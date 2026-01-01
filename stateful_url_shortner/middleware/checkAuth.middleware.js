import { getId } from "../services/login.services.js";

async function checkLoginAuth(req, res, next) {
  const cookieUid = req.cookies?.uid;
  if (!cookieUid) {
    return res.redirect("/login");
  }
  console.log("COOKIEUID: ", cookieUid);

  const user = getId(cookieUid);
  console.log("UID: ", user);

  if (!user) {
    return res.redirect("/login");
  }
  req.user = user;
  next();
}

async function selectedurl(req, res, next) {
  const cookieUid = req.cookies?.uid;

  const user = getId(cookieUid);

  req.user = user;
  next();
}

export { checkLoginAuth, selectedurl };
