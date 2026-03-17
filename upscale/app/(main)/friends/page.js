"use client";

import { MOCK_FRIENDS } from "@/app/lib/mockData";
import { MessageCircle, UserPlus, Search } from "lucide-react";
import Link from "next/link";
import "./friends.css";

export default function FriendsPage() {
  return (
    <div className="friends fade-in">
      <header className="friends-header">
        <div className="header-info">
          <h1>Eco Network</h1>
          <p>Your recycling community and friends.</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={18} /> Add Friend
        </button>
      </header>

      <div className="search-bar-container glass-panel">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search friends by name or username..." 
          className="search-input"
        />
      </div>

      <div className="friends-grid">
        {MOCK_FRIENDS.map((friend) => (
          <div key={friend.id} className="friend-card glass-panel">
            <div className="friend-info">
              <div className="friend-avatar-wrapper">
                <img src={friend.avatar} alt={friend.name} className="friend-avatar" />
                <div className={`status-indicator ${friend.status}`}></div>
              </div>
              <div className="friend-details">
                <h3>{friend.name}</h3>
                <span className="friend-level">Level {friend.level}</span>
                <p className="friend-status-text">
                  {friend.status === "online" ? "Online now" : `Last seen: ${friend.lastRecycled.split(",")[1]}`}
                </p>
              </div>
            </div>
            
            <div className="friend-actions">
              <Link href={`/chat/${friend.id}`} className="chat-btn">
                <MessageCircle size={18} /> Message
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
