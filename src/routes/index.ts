import userRoutes from "./user.ts";

function setupRoutes(app) {
  app.use("/users", userRoutes);
}

export default setupRoutes;
