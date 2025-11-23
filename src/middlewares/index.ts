import { json, urlencoded } from "express";
import morgan from "morgan";
import responseTime from "response-time";

import helmetMiddleware from "./security.ts";
import corsMiddleware from "./cors.ts";

function setupMiddlewares(app) {
  app.use(helmetMiddleware);
  app.use(corsMiddleware);

  app.use(morgan("dev"));
  app.use(responseTime());

  app.use(json());
  app.use(urlencoded({ extended: true }));
}

export default setupMiddlewares;
