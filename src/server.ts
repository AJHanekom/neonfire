// Load configuration
import http from "http";
import db from "./db/index.ts";
import app from "./app.ts";
import environment from "./environment.ts";
import { WebSocketServer } from "ws";

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("A new client connected via WebSocket!");

  ws.on("message", (data) => {
    const message = data.toString();
    console.log(`WebSocket received: ${message}`);

    // Echo the message back to the sender
    ws.send(`You said: ${message}`);

    // Broadcast to all other connected clients
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(`Broadcast: ${message}`);
      }
    });
  });

  // Event listener for client disconnections
  ws.on("close", () => {
    console.log("WebSocket client disconnected.");
  });

  // Send an initial message to the new client
  ws.send("Welcome! You are now connected via WebSocket.");
});

server.listen(environment.port, environment.host, async () => {
  console.log(
    `Server running in ${environment.type} mode on port ${environment.port}`
  );
  testDatabaseConnection();
});

async function testDatabaseConnection() {
  try {
    await db.raw("SELECT 1");
    console.log(`Server is connected to database.`);
  } catch (err: any) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
}
