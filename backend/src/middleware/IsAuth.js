import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";

export const isAuth = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    const decodedToken = jwt.verify(token, ENV.JWT_SECRET);

    req.userId = decodedToken.userId;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      res.clearCookie("token");

      return res.status(401).json({
        message: "Session expired. Please login again.",
      });
    }

    return res.status(401).json({
      message: "Invalid token",
      error: error.message,
    });
  }
};