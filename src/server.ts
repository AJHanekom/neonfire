// Entry point of the application
import app from "./application.ts";
import environment from "./environment.ts";

import { Database } from "./database/database.ts";

app.listen(environment.port, environment.host, () => {
  console.info(
    `Server running in ${environment.type} mode on port ${environment.port}`
  );
  Database.ping();
});
