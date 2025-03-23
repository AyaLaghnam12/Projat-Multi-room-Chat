import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";

const socket = io("http://localhost:5002");

const ChatRoom = () => {
  const { roomName } = useParams();
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    socket.emit("joinRoom", roomName);

    socket.on("message", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socket.emit("leaveRoom", roomName);
    };
  }, [roomName]);

  const sendMessage = () => {
    if (messageInput.trim() !== "") {
      socket.emit("sendMessage", messageInput, roomName);
      setMessageInput("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-600 mb-4">Room: {roomName}</h2>

      <div className="w-3/4 h-80 bg-white shadow-md rounded-lg p-4 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div key={idx} className="p-2 bg-gray-200 rounded my-2">{msg}</div>
        ))}
      </div>

      <div className="flex w-3/4 mt-4">
        <input
          type="text"
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          className="flex-1 p-2 border rounded-l-lg"
          placeholder="Type a message..."
        />
        <button onClick={sendMessage} className="bg-indigo-500 text-white px-4 py-2 rounded-r-lg">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatRoom;
