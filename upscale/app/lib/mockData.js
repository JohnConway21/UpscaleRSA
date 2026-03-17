export const MOCK_STATS = {
  totalWeight: 145.2, // in lbs
  carbonSaved: 284, // in kg CO2
  streakDays: 14,
  breakdown: [
    { name: "Plastic", value: 45, fill: "#22c55e" },
    { name: "Glass", value: 35, fill: "#3b82f6" },
    { name: "Cardboard", value: 40, fill: "#f59e0b" },
    { name: "Metal", value: 25, fill: "#64748b" },
  ]
};

export const MOCK_FRIENDS = [
  { id: "1", name: "Sarah Jenkins", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Sarah", status: "online", lastRecycled: "Plastic, 2hrs ago", level: 14 },
  { id: "2", name: "Mike Chen", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Mike", status: "offline", lastRecycled: "Glass, 1 day ago", level: 8 },
  { id: "3", name: "Emma Wilson", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Emma", status: "online", lastRecycled: "Cardboard, just now", level: 21 },
  { id: "4", name: "David Rodriguez", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=David", status: "offline", lastRecycled: "Metal, 3 days ago", level: 5 },
];

export const MOCK_CHATS = {
  "1": [
    { id: "c1", sender: "Sarah Jenkins", text: "Hey! Did you take the glass recycling down today?", time: "10:30 AM", isMe: false },
    { id: "c2", sender: "Me", text: "Yes! Dropped it off at the new center.", time: "10:32 AM", isMe: true },
    { id: "c3", sender: "Sarah Jenkins", text: "Awesome, I'm going later with my plastics. Trying to beat my streak!", time: "10:35 AM", isMe: false },
  ],
  "3": [
    { id: "c4", sender: "Emma Wilson", text: "Did you see the new community challenge?", time: "2:00 PM", isMe: false },
    { id: "c5", sender: "Me", text: "Not yet! What is it?", time: "2:15 PM", isMe: true },
  ]
};

export const MOCK_POSTS = [
  {
    id: "p1",
    authorId: "1",
    authorName: "Sarah Jenkins",
    authorAvatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Sarah",
    title: "Lots of moving boxes!",
    description: "Just moved in and have about 20 large cardboard boxes in perfect condition. Anyone need them before I recycle?",
    distance: "0.2 miles away",
    timePosted: "2 hours ago",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop",
    type: "request"
  },
  {
    id: "p2",
    authorId: "3",
    authorName: "Emma Wilson",
    authorAvatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Emma",
    title: "Looking for glass jars",
    description: "I am starting a pickling project and need clean glass jars! Will come pick them up anywhere in the neighborhood.",
    distance: "1.5 miles away",
    timePosted: "5 hours ago",
    image: null,
    type: "post"
  },
  {
    id: "p3",
    authorId: "99",
    authorName: "David M.",
    authorAvatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Davem",
    title: "Old Electronics to Recycle",
    description: "I have 2 old monitors and a broken printer. The local center doesn't take them. Does anyone know where I can drop these off?",
    distance: "3.0 miles away",
    timePosted: "1 day ago",
    image: "https://images.unsplash.com/photo-1550005973-54cac37c5d05?q=80&w=800&auto=format&fit=crop",
    type: "request"
  }
];

export const MOCK_AI_RESPONSES = [
  {
    item: "PET Plastic Water Bottle",
    category: "Recycling",
    color: "#3b82f6", // Blue
    confidence: "98%",
    instructions: "Empty all liquids. Keep the cap on. Place in the blue recycling bin. Do not bag recyclables."
  },
  {
    item: "Banana Peel",
    category: "Compost",
    color: "#22c55e", // Green
    confidence: "99%",
    instructions: "Place directly into your green compost bin. Great for soil nutrients! Do not include plastic produce stickers."
  },
  {
    item: "Old Smartphone",
    category: "E-Waste",
    color: "#f59e0b", // Orange/Yellow
    confidence: "95%",
    instructions: "Do NOT place in standard bins. Battery poses a fire hazard. Drop off at designated e-waste collection sites or participating electronics retailers."
  },
  {
    item: "Greasy Pizza Box",
    category: "Garbage / Compost",
    color: "#ef4444", // Red/Grey
    confidence: "88%",
    instructions: "Heavily greased cardboard cannot be recycled. Tear off clean top half for recycling; place greasy bottom half in compost or garbage (check local rules)."
  }
];

export const getMockAiAnalysis = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Pick a random response
      const randomInd = Math.floor(Math.random() * MOCK_AI_RESPONSES.length);
      resolve(MOCK_AI_RESPONSES[randomInd]);
    }, 2000); // Simulate network latency
  });
};
