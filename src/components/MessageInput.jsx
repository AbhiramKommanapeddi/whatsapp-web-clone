import React, { useState } from 'react'
import { api } from '../api'

export default function MessageInput({ wa_id, onSent }) {
  const [text, setText] = useState('')
  if (!wa_id) return null

  async function handleSend(e) {
    e.preventDefault()
    if (!text.trim()) return
    try {
      const res = await api.post(`/conversations/message`, { wa_id, text });
      setText('')
      onSent && onSent(res.data)
    } catch (err) { console.error(err); }
  }

  return (
    <form onSubmit={handleSend} className="p-4 border-t flex gap-2">
      <input value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message" className="flex-1 border rounded p-2" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
    </form>
  )
}
