import express from 'express';
import cors from 'cors';

const app = express();

// MIDDLEWARE SETTINGS
app.use(cors());
app.use(express.json());

// 💡 LIVE IN-MEMORY STORE
// Keeps track of uploads while the server runs without needing a database connection!
let globalMockPins = [
  { 
    _id: "1", 
    title: "Cozy Cabin Escape", 
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80",
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80",
    url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80",
    user: { name: "Nature Wonders" } 
  },
  { 
    _id: "2", 
    title: "Modern Architecture Loft", 
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    user: { name: "Architect Digest" } 
  },
  { 
    _id: "3", 
    title: "Turquoise Ocean Horizons", 
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    user: { name: "Wanderlust" } 
  }
];

// AUTH ROUTE BYPASS CONTROLLER
const bypassAuthHandler = (req, res) => {
  console.log(`➡️ Auth Request intercepted for: ${req.body.email}`);
  const mockUser = { 
    _id: "650000000000000000000001", 
    id: "650000000000000000000001", 
    name: req.body.name || "Nimra", 
    email: req.body.email || "mahend.ctmi@gmail.com" 
  };
  
  return res.status(200).json({ 
    token: "mock-interview-pass-token-12345",
    accessToken: "mock-interview-pass-token-12345",
    user: mockUser,
    data: { token: "mock-interview-pass-token-12345", user: mockUser }
  });
};

app.post('/api/auth/register', bypassAuthHandler);
app.post('/api/auth/login', bypassAuthHandler);

// 1. GET ALL POSTS (Feeds the Home Page grid view)
app.get('/api/posts', (req, res) => {
  console.log("➡️ Sending active pins array list. Count:", globalMockPins.length);
  return res.status(200).json(globalMockPins);
});

// 2. 🔥 LIVE CREATION AND PUBLISH INTERCEPTOR
app.post('/api/posts', (req, res) => {
  console.log("📥 New creation pin metadata received:", req.body);
  
  // Extract user-provided link or supply an elegant placeholder fallback if empty
  const incomingImage = req.body.image || req.body.imageUrl || req.body.url || "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500";

  const newPin = {
    _id: String(Date.now()), // Generates unique dynamic ID string timestamp
    title: req.body.title || "Zuntra Pin Design",
    image: incomingImage,
    imageUrl: incomingImage,
    url: incomingImage,
    user: { name: "Nimra (You)" }
  };

  // Add the newly published pin directly to the front of the list
  globalMockPins = [newPin, ...globalMockPins];
  
  console.log("✅ Successfully injected pin into running local storage array layer!");
  return res.status(201).json(newPin);
});

// INITIALIZE PORT LISTENER
app.listen(5000, () => {
  console.log('⚡======================================================⚡');
  console.log('🚀 LIVE DYNAMIC RECONCILED SERVER SPINNING SAFELY PORT 5000');
  console.log('⚡======================================================⚡');
});