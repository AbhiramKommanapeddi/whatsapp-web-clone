import React, { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";

export default function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar selected={selectedChat} onSelect={setSelectedChat} />

      {/* Chat window */}
      <div className="flex-grow flex flex-col bg-white shadow-xl rounded-l-3xl overflow-hidden">
        <ChatWindow wa_id={selectedChat} />
      </div>
    </div>
  );
}
