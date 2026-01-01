import express, { urlencoded } from "express";
import dotenv from "dotenv";
import urlRoutes from "./route/url.routes.js";
import userRoutes from "./route/user.routes.js";
import cookieParser from "cookie-parser";
import {
  checkLoginAuth,
  selectedurl,
} from "./middleware/checkAuth.middleware.js";
import staticRoutes from "./route/staticPage.routes.js";
import path from "path";

import connect_db from "./connection/connect.js";
dotenv.config({ path: "../.env" });

connect_db(process.env.MONGODB_URI);

const app = express();

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use("/url", checkLoginAuth, urlRoutes);
app.use("/", selectedurl, staticRoutes);
app.use("/user", userRoutes);

app.listen(8000, () => console.log("The app is running at 8000."));
