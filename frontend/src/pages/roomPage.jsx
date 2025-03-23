import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RoomPage = () => {
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState("");

  const rooms = ["Maths", "Physics", "WEB", "UML", "Administration systeme", "DATA-BASE"];

  const handleJoinRoom = () => {
    if (selectedRoom) {
      navigate(`/chat/${selectedRoom}`); // Redirige vers la page de discussion
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">Choose a Chat Room</h2>
      
      <select
        value={selectedRoom}
        onChange={(e) => setSelectedRoom(e.target.value)}
        className="p-3 border rounded-lg shadow-md"
      >
        <option value="">Select a Room</option>
        {rooms.map((room) => (
          <option key={room} value={room}>{room}</option>
        ))}
      </select>

      <button
        onClick={handleJoinRoom}
        className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
        disabled={!selectedRoom}
      >
        Join Room
      </button>
    </div>
  );
};

export default RoomPage;
