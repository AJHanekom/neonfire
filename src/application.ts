import express from "express";
import type { Application } from "express";

// middleware
import setupMiddlewares from "./middleware/index.ts";
import setupRoutes from "./routes.ts";

// utilities
import errorHandler from "./utilities/error.ts";
import notFoundHandler from "./utilities/404.ts";

const app: Application = express();

setupMiddlewares(app);
setupRoutes(app);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
