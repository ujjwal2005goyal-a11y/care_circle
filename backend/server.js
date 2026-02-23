const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Create HTTP server (IMPORTANT: wrap Express app)
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Import routes
const authRoutes = require('./routes/auth');
const moodRoutes = require('./routes/mood');
const communityRoutes = require('./routes/community');
const chatbotRoutes = require('./routes/chatbot');

app.use('/api/auth', authRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/chatbot', chatbotRoutes);

// WebSocket Logic
const CommunityMessage = require('./models/CommunityMessage');

let activeUsers = 0;

io.on('connection', (socket) => {
  activeUsers++;
  console.log(`✅ User connected: ${socket.id}, Total users: ${activeUsers}`);

  // Broadcast user count to all clients
  io.emit('user_count', activeUsers);

  // Load existing messages from database
  socket.on('load_messages', async () => {
    try {
      const messages = await CommunityMessage.find()
        .sort({ timestamp: 1 })
        .limit(50)
        .populate('userId', 'name email');

      socket.emit('load_messages', messages);
    } catch (error) {
      console.error('Error loading messages:', error);
      socket.emit('error', { message: 'Failed to load messages' });
    }
  });

  // Handle new message
  socket.on('send_message', async (messageData) => {
    try {
      const { user, text, userId } = messageData;

      if (!text || text.trim().length === 0) {
        socket.emit('error', { message: 'Message cannot be empty' });
        return;
      }

      // Save to database
      const message = new CommunityMessage({
        user: user,
        userId: userId || null,
        text: text.trim(),
        timestamp: new Date()
      });

      await message.save();
      await message.populate('userId', 'name email');

      // Broadcast to all connected clients
      io.emit('receive_message', message);

      console.log(`📨 Message from ${user}: ${text}`);
    } catch (error) {
      console.error('Error saving message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Handle user disconnect
  socket.on('disconnect', () => {
    activeUsers--;
    console.log(`❌ User disconnected: ${socket.id}, Total users: ${activeUsers}`);
    io.emit('user_count', activeUsers);
  });
});

// IMPORTANT: Use 'server.listen' instead of 'app.listen'
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 WebSocket ready for connections`);
});