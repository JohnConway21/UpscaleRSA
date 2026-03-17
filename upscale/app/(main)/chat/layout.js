"use client";

import { MOCK_FRIENDS } from "@/app/lib/mockData";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./chat.css";

export default function ChatLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="chat-container fade-in">
      <div className="chat-sidebar glass-panel">
        <div className="chat-sidebar-header">
          <h2>Messages</h2>
        </div>
        
        <div className="conversations-list">
          {MOCK_FRIENDS.map((friend) => {
            const isActive = pathname === `/chat/${friend.id}`;
            return (
              <Link 
                key={friend.id} 
                href={`/chat/${friend.id}`}
                className={`conversation-item ${isActive ? "active" : ""}`}
              >
                <div className="convo-avatar">
                  <img src={friend.avatar} alt={friend.name} />
                  {friend.status === "online" && <div className="convo-status-dot"></div>}
                </div>
                <div className="convo-info">
                  <div className="convo-name-time">
                    <span className="convo-name">{friend.name}</span>
                  </div>
                  <span className="convo-preview">
                    {friend.status === "online" ? "Active Now" : "Offline"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="chat-main glass-panel">
        {children}
      </div>
    </div>
  );
}
