import express from "express";
import {
  handleCreateShortId,
  handleRedirectUrl,
  handleanalytics,
} from "../controllers/url.controllers.js";
const urlRoutes = express.Router();

urlRoutes.route("/").post(handleCreateShortId);
urlRoutes.route("/:id").get(handleRedirectUrl);
urlRoutes.route("/analytics/:id").get(handleanalytics);

export default urlRoutes;
