import express from "express";
const app = express();
import cors from "cors";

import setupMiddlewares from "./middlewares/index.js";
import setupRoutes from "./routes/index.js";

setupMiddlewares(app);
setupRoutes(app);

import errorHandler from "./utils/error.js";
import notFoundHandler from "./utils/404.js";

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
