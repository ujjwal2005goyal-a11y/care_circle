# Care Circle - Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/care_circle
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
GROQ_API_KEY=your-groq-api-key-here
```

**Get Groq API Key:**
1. Go to https://console.groq.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it in your `.env` file

**MongoDB Setup:**
- **Option 1 (Local):** Install MongoDB locally and use `mongodb://localhost:27017/care_circle`
- **Option 2 (Atlas):** Create a free cluster at https://www.mongodb.com/cloud/atlas and use the connection string

Start backend:
```bash
npm start
# or for development
npm run dev
```

### 2. Frontend Setup

```bash
cd care_circle
npm install
```

(Optional) Create `care_circle/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

### 3. Access the Application

- Frontend: http://localhost:5173 (or the port shown in terminal)
- Backend API: http://localhost:5000/api

## Troubleshooting

### Backend won't start
- Check if MongoDB is running (if using local MongoDB)
- Verify all environment variables are set in `.env`
- Check if port 5000 is available

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in backend
- Verify API URL in frontend `.env` or `vite.config.js`

### Chatbot not working
- Verify `GROQ_API_KEY` is set correctly in backend `.env`
- Check Groq API key is valid and has credits
- Check browser console for errors

### MongoDB connection issues
- Verify MongoDB is running (if local)
- Check connection string format
- Ensure network access is allowed (for Atlas)

## Testing the Setup

1. Start both backend and frontend servers
2. Open the frontend in your browser
3. Register a new account
4. Try sending a message to the chatbot
5. Check if mood tracking works
6. Test community messaging

## Next Steps

- Customize the chatbot system prompt in `backend/routes/chatbot.js`
- Add more features to the dashboard
- Customize the UI/UX
- Add more API endpoints as needed



