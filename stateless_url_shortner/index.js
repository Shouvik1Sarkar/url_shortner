import express, { urlencoded } from "express";
import dotenv from "dotenv";
// import { checkAuth2 } from "./middleware/auth.mddleware.js";

dotenv.config({ path: "../.env" });
import connect_db from "./db/connect.js";
import cookieParser from "cookie-parser";
import path from "path";

// routes

import urlRouter from "./routes/url.routes.js";
import userRouter from "./routes/user.routes.js";

// middlewares
import { checkAuthBeforeLogIn } from "./middleware/auth.mddleware.js";
import staticRoutes from "./routes/staticRoutes.js";

connect_db(process.env.MONGODB_URIS);

const app = express();

app.use(express.json());
app.use(urlencoded({ extended: true }));

app.use(cookieParser());

app.set("view engine", "ejs");

app.set("views", path.resolve("./views"));

app.use("/url", checkAuthBeforeLogIn, urlRouter);
app.use("/", checkAuthBeforeLogIn, staticRoutes);
app.use("/user", userRouter);

app.listen(8000, () => console.log("App running at port 8000"));
