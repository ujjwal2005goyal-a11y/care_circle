const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');
const ChatSession = require('../models/ChatSession');
const jwt = require('jsonwebtoken');

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get or create chat session
router.get('/session', verifyToken, async (req, res) => {
  try {
    let session = await ChatSession.findOne({ userId: req.userId })
      .sort({ updatedAt: -1 });

    if (!session) {
      session = new ChatSession({
        userId: req.userId,
        messages: [],
      });
      await session.save();
    }

    res.json({ session });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send message to chatbot
router.post('/message', verifyToken, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: 'Message is required' });
    }

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your-groq-api-key-here') {
      console.error('GROQ_API_KEY is not set or is using placeholder value');
      return res.status(500).json({ 
        message: 'Groq API key is not configured. Please set GROQ_API_KEY in your backend/.env file. Get a free key at https://console.groq.com/',
        error: 'API_KEY_MISSING'
      });
    }

    // Get or create session
    let session = await ChatSession.findOne({ userId: req.userId })
      .sort({ updatedAt: -1 });

    if (!session) {
      session = new ChatSession({
        userId: req.userId,
        messages: [],
      });
    }

    // Add user message
    const userMessage = {
      role: 'user',
      content: message.trim(),
      timestamp: new Date(),
    };

    session.messages.push(userMessage);
    session.updatedAt = new Date();

    // Prepare messages for Groq API
    const systemMessage = {
      role: 'system',
      content: 'You are a compassionate mental health support assistant for Care Circle. Provide empathetic, caring responses and encourage professional help when needed. Be warm, understanding, and supportive. Keep responses concise but meaningful. Always prioritize the user\'s wellbeing and safety.',
    };

    const apiMessages = [
      systemMessage,
      ...session.messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages: apiMessages,
      model:'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 500,
    });

    const aiResponse = completion.choices[0]?.message?.content || 
      "I'm here to help. Could you tell me more about what you're feeling?";

    // Add AI response
    const assistantMessage = {
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date(),
    };

    session.messages.push(assistantMessage);
    session.updatedAt = new Date();
    await session.save();

    res.json({
      message: 'Chat response generated',
      response: assistantMessage,
      session: {
        id: session._id,
        messages: session.messages,
      },
    });
  } catch (error) {
    console.error('Groq API Error:', error);
    
    // Provide more detailed error messages
    let errorMessage = 'Error generating response';
    if (error.message) {
      errorMessage = error.message;
    } else if (error.response) {
      errorMessage = error.response.data?.error?.message || 'API request failed';
    }
    
    // If API key is missing or invalid
    if (errorMessage.includes('API key') || errorMessage.includes('401') || errorMessage.includes('Unauthorized')) {
      errorMessage = 'Groq API key is missing or invalid. Please check your .env file and ensure GROQ_API_KEY is set correctly.';
    }
    
    res.status(500).json({ 
      message: errorMessage,
      error: error.message || 'Unknown error',
      details: process.env.GROQ_API_KEY ? 'API key is set' : 'API key is NOT set in environment'
    });
  }
});

// Get chat history
router.get('/history', verifyToken, async (req, res) => {
  try {
    const session = await ChatSession.findOne({ userId: req.userId })
      .sort({ updatedAt: -1 });

    if (!session) {
      return res.json({ messages: [] });
    }

    res.json({ messages: session.messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Clear chat history
router.delete('/session', verifyToken, async (req, res) => {
  try {
    await ChatSession.deleteMany({ userId: req.userId });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

