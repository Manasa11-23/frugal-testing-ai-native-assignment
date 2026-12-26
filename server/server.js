
const express = require("express");
const path = require("path");
const WebSocket = require("ws");

const app = express();

const PORT = 3000;
const WS_PORT = 8080;

// Serve frontend files
app.use(express.static(
    path.join(__dirname, "../public")
));

// Start HTTP server
app.listen(PORT, () => {
    console.log(
        `Frontend running at http://localhost:${PORT}`
    );
});

// Create WebSocket server
const wss = new WebSocket.Server({
    port: WS_PORT
});

console.log(
    `WebSocket server running at ws://localhost:${WS_PORT}`
);

// Generate active grid position
function generateUpdate() {

    return {
        type: "GRID_UPDATE",
        row: Math.floor(Math.random() * 10),
        col: Math.floor(Math.random() * 10),
        timestamp: Date.now()
    };
}

// Handle client connections
wss.on("connection", (socket) => {

    console.log("Browser connected!");

    const interval = setInterval(() => {

        if (socket.readyState === WebSocket.OPEN) {

            const update = generateUpdate();

            socket.send(JSON.stringify(update));

            console.log("Sent:", update);
        }

    }, 1000);

    socket.on("close", () => {

        clearInterval(interval);

        console.log("Browser disconnected");
    });

    socket.on("error", (error) => {
        console.log("WebSocket error:", error.message);
    });

});
