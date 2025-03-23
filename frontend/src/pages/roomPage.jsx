import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import './roomPage.css'; 

const socket = io("http://localhost:5002");

const RoomPage = () => {
  const [currentRoom, setCurrentRoom] = useState("Maths");
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [error, setError] = useState(null);
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    socket.emit("joinRoom", currentRoom); 

    socket.on("message", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socket.emit("leaveRoom", currentRoom); 
    };
  }, [currentRoom]);

  const sendMessage = (message) => {
    if (message && currentRoom) {
      setSendingMessage(true);
      socket.emit("sendMessage", message, currentRoom, (response) => {
        if (response.success) {
          setSendingMessage(false);
          setMessageInput(""); 
        } else {
          setError("Failed to send message. Please try again.");
          setSendingMessage(false);
        }
      });
    } else {
      setError("Message cannot be empty.");
    }
  };

  return (
    <div className="room-chat-container">
      <h3>Chat in {currentRoom}</h3>

      {error && <div className="error-message">{error}</div>}

      <div className="message-list">
        {messages.map((msg, idx) => (
          <div key={idx} className="message">{msg}</div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type a message"
        value={messageInput}
        onChange={(e) => setMessageInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage(messageInput);
          }
        }}
        disabled={sendingMessage}
      />

      {sendingMessage && <div className="loading">Sending...</div>}

      <select
        value={currentRoom}
        onChange={(e) => setCurrentRoom(e.target.value)}
        disabled={sendingMessage}
      >
        <option value="Maths">Maths</option>
        <option value="Physics">Physics</option>
        <option value="WEB">WEB</option>
        <option value="UML">UML</option>
        <option value="Administration systeme">Administration systeme</option>
        <option value="DATA-BASE">DATA-BASE</option>
      </select>
    </div>
  );
};

export default RoomPage;
