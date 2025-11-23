// Function to test web socket connection
import WebSocket from "ws";

function testWebSocket() {
  const ws = new WebSocket("ws://localhost:3200");

  ws.onopen = () => {
    console.log("WebSocket connection opened.");
    ws.send("Hello from test client!");
  };

  ws.onmessage = (event) => {
    console.log(`WebSocket message received: ${event.data}`);
    if (event.data === "You said: Hello from test client!") {
      console.log("WebSocket echo test passed!");
    }
    ws.close();
  };

  ws.onclose = () => {
    console.log("WebSocket connection closed.");
  };

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };
}

testWebSocket();
