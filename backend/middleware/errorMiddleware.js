// Not Found

import { Env } from "../utils/env.js";

const notFound = (req, res, next) => {
  const error = new Error(`Not Found ${req.originalUrl}`);
  res.status = 404;
  next();
};

//  Error Handler

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 404 : res.statusCode;
  let message = err.message;

  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 404;
    message = "Resource Not Found";
  }

  res.status(statusCode).json({
    message,
    stack: Env.NODE_ENV === "production" ? null : err.stack,
  });
};

export { notFound, errorHandler };
