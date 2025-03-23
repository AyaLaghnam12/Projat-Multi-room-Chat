import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5192", 
    methods: ["GET", "POST"],
    credentials: true
  }
});

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("joinRoom", (room) => {
    socket.join(room); 
    console.log(`User joined room: ${room}`);
  });

  socket.on("sendMessage", (message, room, callback) => {
    io.to(room).emit("message", message); 
    callback({ success: true }); 
  });

  socket.on("leaveRoom", (room) => {
    socket.leave(room); 
    console.log(`User left room: ${room}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

export { app, server };
