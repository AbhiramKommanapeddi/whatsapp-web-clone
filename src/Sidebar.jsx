// Sidebar.jsx (modified)
import React, { useEffect, useState } from 'react';

const mockConversations = [
  {
    wa_id: '12345',
    lastMessage: {
      name: 'Alice',
      text: 'Hey, how are you?',
      timestamp: Date.now() - 1000 * 60 * 5, // 5 minutes ago
    }
  },
  {
    wa_id: '67890',
    lastMessage: {
      name: 'Bob',
      text: 'Let\'s catch up tomorrow!',
      timestamp: Date.now() - 1000 * 60 * 60, // 1 hour ago
    }
  }
];

export default function Sidebar({ onSelect, selected }) {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    // Simulate fetching API data with fallback to mock data
    // Replace this with your API call when ready
    const fetchConversations = async () => {
      try {
        // const res = await api.get('/conversations');
        // if (res.data.length) setConversations(res.data);
        // else setConversations(mockConversations);

        // For now, use mock data directly
        setConversations(mockConversations);
      } catch (error) {
        console.error(error);
        setConversations(mockConversations);
      }
    };
    fetchConversations();
  }, []);

  return (
    <div className="h-full p-4 overflow-auto border-r border-gray-300 w-72">
      <h2 className="font-bold text-xl mb-4">Chats</h2>
      {conversations.length === 0 && <p>No chats yet</p>}
      {conversations.map(c => (
        <div
          key={c.wa_id}
          className={`cursor-pointer p-3 rounded hover:bg-gray-200 ${selected === c.wa_id ? 'bg-gray-300' : ''}`}
          onClick={() => onSelect(c.wa_id)}
        >
          <div className="font-semibold">{c.lastMessage.name || c.wa_id}</div>
          <div className="text-sm text-gray-600 truncate">{c.lastMessage.text || '[media]'}</div>
          <div className="text-xs text-gray-400">{new Date(c.lastMessage.timestamp).toLocaleTimeString()}</div>
        </div>
      ))}
    </div>
  );
}
