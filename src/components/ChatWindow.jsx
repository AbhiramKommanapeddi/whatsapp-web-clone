import React, { useEffect, useRef, useState } from 'react'
import { api } from '../api'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'
import { io } from 'socket.io-client'

const SOCKET = io(import.meta.env.VITE_API_BASE || 'http://localhost:4000');

export default function ChatWindow({ wa_id }) {
  const [messages, setMessages] = useState([])
  const bottomRef = useRef(null)

  useEffect(() => {
    if (!wa_id) return
    fetchMessages(wa_id)
  }, [wa_id])

  function fetchMessages(id) {
    api.get(`/conversations/${id}/messages`).then(r => setMessages(r.data)).catch(e=>console.error(e))
  }

  useEffect(() => {
    SOCKET.on('new_message', (msg) => {
      if (msg.wa_id === wa_id) setMessages(prev => [...prev, msg])
    })
    SOCKET.on('status_update', (upd) => {
      setMessages(prev => prev.map(m => String(m._id) === String(upd._id) ? {...m, ...upd} : m))
    })
    return () => { SOCKET.off('new_message'); SOCKET.off('status_update'); }
  }, [wa_id])

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages])

  return (
    <div className="h-screen flex flex-col">
      <div className="border-b p-4 font-medium">{wa_id || 'Select a chat'}</div>
      <div className="flex-1 overflow-auto p-4">
        {messages.map(m => <MessageBubble key={m._id} m={m} />)}
        <div ref={bottomRef} />
      </div>
      <MessageInput wa_id={wa_id} onSent={(m)=>setMessages(prev => [...prev, m])} />
    </div>
  )
}
