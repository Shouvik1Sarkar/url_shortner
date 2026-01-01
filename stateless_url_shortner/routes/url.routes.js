import express from "express";
import {
  handleGenerateUrl,
  handleRedirectUrl,
  handleanalytics,
} from "../controllers/url.controllers.js";

const urlRouter = express.Router();
urlRouter.route("/").post(handleGenerateUrl);
urlRouter.route("/:id").get(handleRedirectUrl);
urlRouter.route("/analytics/:id").get(handleanalytics);
export default urlRouter;
