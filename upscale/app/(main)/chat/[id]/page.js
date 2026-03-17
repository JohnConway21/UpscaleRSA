"use client";

import { use } from "react";
import { MOCK_FRIENDS, MOCK_CHATS } from "@/app/lib/mockData";
import { Send, Image as ImageIcon, Smile } from "lucide-react";
import { useState } from "react";

export default function ChatRoom({ params }) {
  // Use React.use to unwrap params
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  
  const friend = MOCK_FRIENDS.find(f => f.id === id);
  const [messages, setMessages] = useState(MOCK_CHATS[id] || []);
  const [inputValue, setInputValue] = useState("");

  if (!friend) {
    return <div className="chat-error">Chat not found for ID: {id}</div>;
  }

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: "Me",
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, newMessage]);
    setInputValue("");
  };

  return (
    <div className="chat-room fade-in">
      <header className="chat-room-header">
        <div className="chat-room-user">
          <img src={friend.avatar} alt={friend.name} className="chat-room-avatar" />
          <div className="chat-room-info">
            <h3>{friend.name}</h3>
            <span>{friend.status === "online" ? "Online" : `Level ${friend.level}`}</span>
          </div>
        </div>
      </header>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="no-messages">
            <p>Say hi to {friend.name.split(" ")[0]}! 👋</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`message-bubble ${msg.isMe ? "me" : "them"}`}>
              {!msg.isMe && <img src={friend.avatar} alt="avatar" className="msg-avatar" />}
              <div className="msg-content">
                <p className="msg-text">{msg.text}</p>
                <span className="msg-time">{msg.time}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="chat-input-area">
        <button className="chat-action-btn glass-panel"><ImageIcon size={20} /></button>
        <form onSubmit={handleSend} className="chat-input-form glass-panel">
          <input 
            type="text" 
            placeholder="Type a message..." 
            className="chat-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="button" className="chat-action-btn px-0"><Smile size={20} /></button>
          <button type="submit" className="btn-primary chat-send-btn" disabled={!inputValue.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
