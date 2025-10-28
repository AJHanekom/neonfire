import userRoutes from "./user.js";

function setupRoutes(app) {
  app.use("/users", userRoutes);
}

export default setupRoutes;
