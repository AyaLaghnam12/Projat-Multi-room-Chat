import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import http from "http"; 
import { connectDB } from "../lib/db.js"; 
import authRoutes from "../routes/auth.route.js";
import messageRoutes from "../routes/message.route.js";
import { setupSocket } from "../lib/socket.js"; 

dotenv.config();

const PORT = process.env.PORT || 5002;
const __dirname = path.resolve();
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5192",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

app.use((req, res, next) => {
  console.log(`👉 [${req.method}] ${req.url}`);
  next();
});


if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}


connectDB()
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ Database connection error:", err));

const httpServer = http.createServer(app);
setupSocket(httpServer); 

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
