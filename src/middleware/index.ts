import { json, urlencoded } from "express";
import responseTime from "response-time";
import morgan from "morgan";

import helmetMiddleware from "./helmet.ts";
import corsMiddleware from "./cors.ts";

function setupMiddlewares(app) {
  // Security headers
  app.use(helmetMiddleware);
  // Cors headers
  app.use(corsMiddleware);

  // Logging
  app.use(morgan("dev"));
  // Adds response time
  app.use(responseTime());

  app.use(json());
  app.use(urlencoded({ extended: true }));
}

export default setupMiddlewares;
