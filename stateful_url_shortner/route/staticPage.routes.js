import express from "express";
import Url from "../models/url.models.js";

const staticRoutes = express.Router();

staticRoutes.route("/signup").get(async (req, res) => {
  return res.render("signup");
});
staticRoutes.route("/login").get(async (req, res) => {
  return res.render("login");
});
staticRoutes.route("/").get(async (req, res) => {
  return res.render("base");
});
staticRoutes.route("/home").get(async (req, res) => {
  const urls = await Url.find({ createdBy: req.user?._id });
  if (!urls) {
    return res.redirect("/login");
  }
  return res.render("home", {
    urls: urls,
  });
});

export default staticRoutes;
