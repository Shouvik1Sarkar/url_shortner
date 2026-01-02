import express from "express";
import URL from "../models/url.models.js";

const staticRoutes = express.Router();
staticRoutes.route("/home").get(async (req, res) => {
  const all_urls = await URL.find({ createdBy: req.user?._id });
  console.log("urls: ", all_urls);

  res.render("home", { urls: all_urls });
});
staticRoutes.route("/signup").get((req, res) => {
  res.render("signup");
});
staticRoutes.route("/login").get((req, res) => {
  res.render("login");
});

export default staticRoutes;
