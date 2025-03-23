import app from "../index.js"; // Correct import for the default export
import { Server } from "socket.io";
import { createServer } from "http";

// Create the HTTP server with the app
const httpServer = createServer(app);

// Initialize socket.io with the HTTP server
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5192", // Update to match your frontend URL
    credentials: true
  }
});

// Handle socket connections
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Room functionality
  socket.on("joinRoom", (roomName) => {
    socket.join(roomName);
    console.log(`User ${socket.id} joined room: ${roomName}`);
    io.to(roomName).emit("message", `${socket.id} has joined the room.`);
  });

  socket.on("sendMessage", (message, roomName) => {
    io.to(roomName).emit("message", message);
  });

  socket.on("leaveRoom", (roomName) => {
    socket.leave(roomName);
    console.log(`User ${socket.id} left room: ${roomName}`);
    io.to(roomName).emit("message", `${socket.id} has left the room.`);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Export the HTTP server for starting it
export { httpServer as server, io };
