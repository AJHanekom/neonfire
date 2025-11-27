/* 
This is the main route index where all other routes are added.
*/
import userRoutes from "./modules/user/routes/user.routes.ts";

function setupRoutes(app) {
  app.use("/users", userRoutes);
}

export default setupRoutes;
