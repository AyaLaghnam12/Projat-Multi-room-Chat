import { Server } from "socket.io";
import { createServer } from "http";

const setupSocket = (app) => {
  const httpServer = createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5192",
    },
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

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

  return { httpServer, io };
};

export { setupSocket };
