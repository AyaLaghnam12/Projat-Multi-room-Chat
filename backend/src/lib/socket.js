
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

const userSockets = new Map();


const getReceiverSocketId = (receiverId) => {
  return userSockets.get(receiverId);  
};

io.on("connection", (socket) => {
  console.log("New client connected");

  
  socket.on("userConnected", (userId) => {
    userSockets.set(userId, socket.id);  
    console.log(`User ${userId} connected with socket ID: ${socket.id}`);
  });

  socket.on("joinRoom", (room) => {
    socket.join(room); 
    console.log(`User joined room: ${room}`);
  });


  socket.on("sendMessage", (message, room, callback) => {
    io.to(room).emit("message", message);
  
    if (typeof callback === "function") {  
      callback({ success: true });
    }
  });
  

  socket.on("leaveRoom", (room) => {
    socket.leave(room); 
    console.log(`User left room: ${room}`);
  });

  
  socket.on("disconnect", () => {
    
    userSockets.forEach((socketId, userId) => {
      if (socketId === socket.id) {
        userSockets.delete(userId);  
        console.log(`User ${userId} disconnected`);
      }
    });
  });
});

export { io, getReceiverSocketId };  
export { app, server };

