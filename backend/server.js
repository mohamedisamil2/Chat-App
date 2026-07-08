import express from "express";
import dotenv from "dotenv";
import usersRouter from "./routes/usresRoute.js";
import { mongoDB } from "./config/mongoDB.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import cookieParser from "cookie-parser";
import { Env } from "./utils/env.js";

dotenv.config();
console.log("SERVER API KEY:", Env.RESEND_API_KEY);

mongoDB();

const port = Env.PORT;
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Users
app.use("/api/user", usersRouter);

// Error Handler
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`server running in port: ${port}`);
});
