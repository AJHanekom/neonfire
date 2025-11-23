import express from "express";
const app = express();

import setupMiddlewares from "./middlewares/index.ts";
import setupRoutes from "./routes/index.ts";

setupMiddlewares(app);
setupRoutes(app);

import errorHandler from "./utils/error.ts";
import notFoundHandler from "./utils/404.ts";

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
