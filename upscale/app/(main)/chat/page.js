import { MessageSquare } from "lucide-react";

export default function ChatEmptyState() {
  return (
    <div className="chat-empty-state fade-in">
      <div className="empty-icon-wrapper">
        <MessageSquare size={48} />
      </div>
      <h2>Your Conversations</h2>
      <p>Select a friend from the sidebar to view your chat history or start a new conversation.</p>
    </div>
  );
}
