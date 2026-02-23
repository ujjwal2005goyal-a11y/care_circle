# Care Circle - Mental Health Support Application

A full-stack mental health support application with AI chatbot integration, community features, and mood tracking.

## Features

- 🔐 User Authentication (Register/Login)
- 🤖 AI Chatbot powered by Groq API
- 💬 Community messaging
- 📊 Mood tracking
- 🎯 Wellness resources and tips
- 💚 Relief activities

## Tech Stack

### Frontend
- React 19
- React Router
- Vite
- Tailwind CSS
- Lucide React Icons

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- Groq SDK (for AI chatbot)
- JWT Authentication
- bcryptjs (password hashing)

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Groq API key (get from https://console.groq.com/)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/care_circle
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/care_circle?retryWrites=true&w=majority

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
GROQ_API_KEY=your-groq-api-key-here
```

4. Start the backend server:
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd care_circle
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the care_circle directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Mood Tracking
- `GET /api/mood` - Get all mood scores
- `POST /api/mood` - Add a mood score
- `GET /api/mood/latest` - Get latest mood score

### Community
- `GET /api/community` - Get all community messages
- `POST /api/community` - Send a community message

### Chatbot
- `GET /api/chatbot/session` - Get or create chat session
- `POST /api/chatbot/message` - Send message to AI chatbot
- `GET /api/chatbot/history` - Get chat history
- `DELETE /api/chatbot/session` - Clear chat history

## Project Structure

```
care_circle/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── CommunityMessage.js  # Community message model
│   │   └── ChatSession.js       # Chat session model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── mood.js              # Mood tracking routes
│   │   ├── community.js         # Community routes
│   │   └── chatbot.js           # Chatbot routes
│   ├── server.js                # Express server
│   └── package.json
│
└── care_circle/
    ├── src/
    │   ├── pages/
    │   │   ├── auth.jsx         # Authentication page
    │   │   ├── dashboard.jsx    # Main dashboard
    │   │   ├── community.jsx    # Community page
    │   │   ├── resource.jsx     # Resources page
    │   │   ├── tips.jsx         # Tips page
    │   │   └── relief.jsx       # Relief activities page
    │   ├── utils/
    │   │   └── api.js            # API utility functions
    │   └── App.jsx              # Main app component
    └── package.json
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `GROQ_API_KEY` - Groq API key for chatbot

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Usage

1. Start MongoDB (if using local MongoDB)
2. Start the backend server
3. Start the frontend development server
4. Open your browser and navigate to the frontend URL
5. Register a new account or login
6. Start using the application!

## Notes

- Make sure MongoDB is running before starting the backend
- The Groq API key is required for the chatbot to work
- JWT tokens are stored in localStorage
- All API requests require authentication (except register/login)

## License

MIT



