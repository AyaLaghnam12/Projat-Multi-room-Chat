
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const ChatRoom = () => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("room1"); 

  useEffect(() => {
    const socket = io("http://localhost:5002", {
      query: { userId: "user123" }
    });

    socket.on("connect", () => {
      console.log("Connected to server with socket ID:", socket.id);
    });

    socket.on("message", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    socket.emit("joinRoom", room); 

    return () => {
      socket.disconnect();
    };
  }, [room]);


 const sendMessage = () => {
    const socket = io("http://localhost:5002");
  
    socket.emit("sendMessage", message, room, (response) => {
      console.log("Server response:", response); 
    });
  
    setMessage("");  
  };
  

  return (
    <div>
      <h1>Chat Room: {room}</h1>
      <div>
        {messages.map((msg, idx) => (
          <div key={idx}>{msg}</div>
        ))}
      </div>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatRoom;
