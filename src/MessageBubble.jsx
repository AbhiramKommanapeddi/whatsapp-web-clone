import React from "react";

export default function MessageBubble({ m }) {
  const isOutgoing = m.direction === "out";

  return (
    <div
      className={`flex mb-3 ${
        isOutgoing ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[65%] px-4 py-2 rounded-lg whitespace-pre-wrap
        ${
          isOutgoing
            ? "bg-green-600 text-white rounded-br-none"
            : "bg-white text-gray-900 rounded-bl-none shadow"
        }
      `}
      >
        {m.text}
        <div className="text-xs mt-1 flex justify-end opacity-60 space-x-1">
          <span>
            {new Date(m.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
          {isOutgoing && (
            <span>
              {m.status === "read"
                ? "✓✓"
                : m.status === "delivered"
                ? "✓✓"
                : "✓"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
