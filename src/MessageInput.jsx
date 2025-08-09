import React, { useState } from "react";
import { api } from "./api.js";

export default function MessageInput({ wa_id, onSent }) {
  const [text, setText] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await api.post("/conversations/message", { wa_id, text });
      onSent(res.data);
      setText("");
    } catch (error) {
      console.error(error);
    }
  };

  if (!wa_id) return null;

  return (
    <form onSubmit={sendMessage} className="flex">
      <input
        type="text"
        placeholder="Type a message"
        className="flex-grow border rounded-full px-4 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-green-600"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="bg-green-600 text-white px-4 rounded-full disabled:opacity-50"
      >
        Send
      </button>
    </form>
  );
}
