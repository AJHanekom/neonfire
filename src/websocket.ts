import { WebSocketServer } from "ws";

export function setupWebSocket(server) {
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
}
