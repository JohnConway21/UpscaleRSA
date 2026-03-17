"use client";

import { MOCK_POSTS } from "@/app/lib/mockData";
import { MapPin, MessageCircle, Clock, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import "./posts.css";

export default function PostsPage() {
  const [filter, setFilter] = useState("all");

  const filteredPosts = MOCK_POSTS.filter(post => {
    if (filter === "all") return true;
    return post.type === filter;
  });

  return (
    <div className="posts-container fade-in">
      <header className="posts-header">
        <div>
          <h1>Community Posts</h1>
          <p>Find items to reuse or request items you need locally.</p>
        </div>
        
        <div className="filter-tabs glass-panel">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >All</button>
          <button 
            className={`filter-btn ${filter === "post" ? "active" : ""}`}
            onClick={() => setFilter("post")}
          >Offers</button>
          <button 
            className={`filter-btn ${filter === "request" ? "active" : ""}`}
            onClick={() => setFilter("request")}
          >Requests</button>
        </div>
      </header>

      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <div key={post.id} className="post-card glass-panel">
            {post.image && (
              <div className="post-image-container">
                <img src={post.image} alt={post.title} className="post-image" />
                <span className={`post-badge ${post.type}`}>
                  {post.type === "post" ? "Offer" : "Request"}
                </span>
              </div>
            )}
            
            <div className={`post-content ${!post.image ? 'no-image-pt' : ''}`}>
              {!post.image && (
                 <span className={`post-badge ${post.type} inline-badge`}>
                  {post.type === "post" ? "Offer" : "Request"}
                </span>
              )}
              <h2 className="post-title">{post.title}</h2>
              <p className="post-desc">{post.description}</p>
              
              <div className="post-meta">
                <div className="meta-item">
                  <MapPin size={14} />
                  <span>{post.distance}</span>
                </div>
                <div className="meta-item">
                  <Clock size={14} />
                  <span>{post.timePosted}</span>
                </div>
              </div>
              
              <div className="post-footer">
                <div className="post-author">
                  <img src={post.authorAvatar} alt={post.authorName} className="author-avatar" />
                  <span className="author-name">{post.authorName}</span>
                </div>
                <Link href={`/chat/${post.authorId}`} className="btn-primary small">
                  <MessageCircle size={16} /> Contact
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link href="/posts/new" className="fab-button">
        <Plus size={24} />
      </Link>
    </div>
  );
}
