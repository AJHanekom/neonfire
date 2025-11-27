// Entry point of the application

import http from "http";
import app from "./application.ts";
import environment from "./environment.ts";

import { setupWebSocket } from "./websocket.ts";
import { Database } from "./database/database.ts";

const server = http.createServer(app);
setupWebSocket(server);

server.listen(environment.port, environment.host, () => {
  console.log(
    `Server running in ${environment.type} mode on port ${environment.port}`
  );
  Database.ping();
});
