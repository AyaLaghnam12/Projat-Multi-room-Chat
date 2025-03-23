import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import Navbar from "./components/Navbar";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import { useAuthStore } from "./store/useAuthStore";
import { useThemeStore } from "./store/useThemeStore";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

// Socket connection to the backend
const socket = io("http://localhost:5002");

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const { theme } = useThemeStore();
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (currentRoom) {
      socket.emit("joinRoom", currentRoom); // Join the selected room
      socket.on("message", (message) => {
        setMessages((prevMessages) => [...prevMessages, message]);
      });
    }

    return () => {
      if (currentRoom) {
        socket.emit("leaveRoom", currentRoom); 
      }
    };
  }, [currentRoom]);

  // Sending messages to the room
  const sendMessage = (message) => {
    if (message && currentRoom) {
      socket.emit("sendMessage", message, currentRoom); // Send message to the room
    }
  };

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div data-theme={theme}>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignUpPage /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route path="/settings" element={<SettingsPage />} />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>

      {/* Multi-Room Chat */}
      {currentRoom && (
        <div>
          <h3>Chat in {currentRoom}</h3>
          <div>
            {messages.map((msg, idx) => (
              <div key={idx}>{msg}</div>
            ))}
          </div>
          <input
            type="text"
            placeholder="Type a message"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage(e.target.value);
                e.target.value = "";
              }
            }}
          />
        </div>
      )}

      {/* Room selection dropdown */}
      <select
        value={currentRoom}
        onChange={(e) => setCurrentRoom(e.target.value)}
      >
        <option value="Maths">Maths</option>
        <option value="Physics">Physics</option>
        <option value="Computer Science">Computer Science</option>
      </select>

      <Toaster />
    </div>
  );
};

export default App;
