import React from 'react'

export default function MessageBubble({ m }) {
  const isOut = m.direction === 'out';
  return (
    <div className={`flex ${isOut ? 'justify-end' : 'justify-start'} mb-3`}> 
      <div className={`${isOut ? 'bg-green-500 text-white' : 'bg-gray-100 text-black'} rounded-lg p-3 max-w-[80%]`}>
        <div className="whitespace-pre-wrap">{m.text}</div>
        <div className="text-xs mt-2 flex items-center justify-between opacity-80">
          <span>{new Date(m.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
          {isOut && <span className="ml-2">{m.status === 'read' ? '✓✓' : m.status === 'delivered' ? '✓✓' : '✓'}</span>}
        </div>
      </div>
    </div>
  )
}
