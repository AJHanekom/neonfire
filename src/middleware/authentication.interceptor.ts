// Authentication interceptor which determines if the current jwt is valid and belongs to a user.
import type { NextFunction, Request, Response } from "express";

import jwt from "jsonwebtoken";
import db from "../database/index.ts";
import environment from "../environment.ts";

interface CustomJwtPayload extends jwt.JwtPayload {
  id: number;
}

const protect = async (req: Request, res: Response, next: NextFunction) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      // Use the centralized JWT secret from our environment configuration
      const decoded = jwt.verify(
        token,
        environment.jwtSecret
      ) as CustomJwtPayload;

      // Handle cases where the token is invalid or doesn't contain the necessary payload
      if (typeof decoded === "string" || !decoded.id) {
        return res
          .status(401)
          .json({ status: "fail", message: "Not authorized, token invalid" });
      }

      // Attach user from the token to the request
      (req as any).user = await db("users")
        .select("id", "username", "email")
        .where("id", decoded.id)
        .first();

      if (!(req as any).user) {
        return res
          .status(401)
          .json({ status: "fail", message: "Not authorized, user not found" });
      }

      next();
    } catch (error) {
      console.error(error);
      return res
        .status(401)
        .json({ status: "fail", message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res
      .status(401)
      .json({ status: "fail", message: "Not authorized, no token provided" });
  }
};

export default { protect };
