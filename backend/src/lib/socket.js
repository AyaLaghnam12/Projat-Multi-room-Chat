/*import { Server } from "socket.io";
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
*/

// src/lib/socket.js
import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5192",  // Adjust to your frontend URL
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Map to store user socket IDs
const userSockets = new Map();

// Function to get the receiver's socket ID based on the user ID
const getReceiverSocketId = (receiverId) => {
  return userSockets.get(receiverId);  // Return the socket ID of the receiver
};

io.on("connection", (socket) => {
  console.log("New client connected");

  // Store socket ID with the user ID when a user connects
  socket.on("userConnected", (userId) => {
    userSockets.set(userId, socket.id);  // Save the user's socket ID
    console.log(`User ${userId} connected with socket ID: ${socket.id}`);
  });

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

  // Remove the user from the userSockets map when they disconnect
  socket.on("disconnect", () => {
    // Assuming user ID is passed when disconnecting
    userSockets.forEach((socketId, userId) => {
      if (socketId === socket.id) {
        userSockets.delete(userId);  // Remove user from the map when disconnected
        console.log(`User ${userId} disconnected`);
      }
    });
  });
});

export { io, getReceiverSocketId };  // Named exports
export { app, server };

