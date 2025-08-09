import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Sidebar({ onSelect, selected }) {
  const [convs, setConvs] = useState([])

  useEffect(() => {
    fetchConversations()
  }, [])

  async function fetchConversations() {
    try {
      const res = await api.get('/conversations');
      setConvs(res.data);
    } catch (err) { console.error(err); }
  }

  return (
    <div className="h-full p-4">
      <h2 className="font-bold text-xl mb-4">Chats</h2>
      <div className="space-y-2 overflow-auto h-[calc(100%-4rem)]">
        {convs.map(c => (
          <div key={c.wa_id} onClick={() => onSelect(c.wa_id)} className={`p-2 rounded hover:bg-gray-100 cursor-pointer ${selected===c.wa_id ? 'bg-gray-100' : ''}`}>
            <div className="flex justify-between">
              <div className="font-medium">{c.lastMessage.name || c.wa_id}</div>
              <div className="text-xs text-gray-500">{new Date(c.lastMessage.timestamp).toLocaleString()}</div>
            </div>
            <div className="text-sm text-gray-600 truncate">{c.lastMessage.text || '[media]'}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
