"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Global State
  const [scans, setScans] = useState([]);
  
  // Start with exactly one mock post from a stranger to test the "Add Friend" flow
  const [posts, setPosts] = useState([
    {
      id: "post-mock-1",
      type: "offer",
      title: "Pristine Moving Boxes",
      description: "Just moved in. I have 10 large cardboard boxes breaking down. Perfect for someone moving soon!",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      date: new Date().toISOString(),
      author: {
        id: "user-stranger-1",
        name: "Eco Neighbor",
        avatar: "https://i.pravatar.cc/150?u=eco",
        isFriend: false
      }
    }
  ]);
  
  const [friends, setFriends] = useState([]);
  const [chats, setChats] = useState([]);

  // Actions
  const addScan = (scanData) => {
    setScans(prev => [{ ...scanData, id: `scan-${Date.now()}` }, ...prev]);
  };

  const addPost = (postData) => {
    setPosts(prev => [{ ...postData, id: `post-${Date.now()}` }, ...prev]);
  };

  const addFriend = (user) => {
    if (!friends.find(f => f.id === user.id)) {
      const newFriend = { ...user, isFriend: true, level: "New Recycler", status: "Online" };
      setFriends(prev => [...prev, newFriend]);
      
      // Update posts to reflect friendship
      setPosts(prev => prev.map(p => 
        p.author.id === user.id ? { ...p, author: { ...p.author, isFriend: true } } : p
      ));
    }
  };

  const sendMessage = (chatId, text, senderId = 'me') => {
    setChats(prev => {
      const existing = prev.find(c => c.id === chatId);
      const newMessage = { id: Date.now(), text, senderId, timestamp: new Date().toISOString() };
      
      if (existing) {
         return prev.map(c => c.id === chatId ? { ...c, messages: [...c.messages, newMessage] } : c);
      } else {
         return [...prev, { id: chatId, messages: [newMessage] }];
      }
    });
  };

  return (
    <AppContext.Provider value={{
      scans, addScan,
      posts, addPost,
      friends, addFriend,
      chats, sendMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
