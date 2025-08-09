// ChatWindow.jsx (modified)
import React, { useEffect, useState, useRef } from 'react';

const mockMessages = {
  '12345': [
    { _id: 'm1', direction: 'in', text: 'Hey!', timestamp: Date.now() - 1000 * 60 * 15, status: 'read' },
    { _id: 'm2', direction: 'out', text: 'Hi Alice, how are you?', timestamp: Date.now() - 1000 * 60 * 14, status: 'read' },
    { _id: 'm3', direction: 'in', text: 'I am good, thanks!', timestamp: Date.now() - 1000 * 60 * 13, status: 'read' },
  ],
  '67890': [
    { _id: 'm4', direction: 'in', text: 'Are you free tomorrow?', timestamp: Date.now() - 1000 * 60 * 120, status: 'delivered' },
    { _id: 'm5', direction: 'out', text: 'Yes, let\'s meet.', timestamp: Date.now() - 1000 * 60 * 110, status: 'delivered' },
  ]
};

export default function ChatWindow({ wa_id }) {
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef();

  useEffect(() => {
    if (!wa_id) {
      setMessages([]);
      return;
    }

    // Simulate API fetch with mock data
    // Replace with your API call when ready
    setMessages(mockMessages[wa_id] || []);
  }, [wa_id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!wa_id) return <div className="p-4">Select a chat to start messaging</div>;

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b font-semibold">{wa_id}</div>
      <div className="flex-grow overflow-auto p-4 bg-gray-50">
        {messages.map(msg => (
          <div
            key={msg._id}
            className={`flex ${msg.direction === 'out' ? 'justify-end' : 'justify-start'} mb-2`}
          >
            <div
              className={`rounded px-4 py-2 max-w-[70%] whitespace-pre-wrap ${
                msg.direction === 'out' ? 'bg-green-600 text-white' : 'bg-gray-300 text-black'
              }`}
            >
              {msg.text}
              <div className="text-xs mt-1 flex justify-end space-x-1 opacity-70">
                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                {msg.direction === 'out' && (
                  <span>
                    {msg.status === 'read' ? '✓✓' : msg.status === 'delivered' ? '✓✓' : '✓'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>
      {/* Keep MessageInput as is */}
    </div>
  );
}
