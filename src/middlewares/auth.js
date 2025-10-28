import { verify } from "jsonwebtoken";
import db from "../db";

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = verify(token, process.env.JWT_SECRET);

      // Attach user from the token to the request
      req.user = await db("users")
        .select("id", "username", "email")
        .where("id", decoded.id)
        .first();

      if (!req.user) {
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
      .json({ status: "fail", message: "Not authorized, no token" });
  }
};

export default { protect };
