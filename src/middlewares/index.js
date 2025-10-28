import { json, urlencoded } from "express";
import morgan from "morgan";
import responseTime from "response-time";

import securityMiddleware from "./security.js";
import corsMiddleware from "./cors.js";

function setupMiddlewares(app) {
  app.use(securityMiddleware);
  app.use(corsMiddleware);

  app.use(morgan("dev"));
  app.use(responseTime());

  app.use(json());
  app.use(urlencoded({ extended: true }));
}

export default setupMiddlewares;
