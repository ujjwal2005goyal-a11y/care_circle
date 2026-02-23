# Chatbot Troubleshooting Guide

## Common Issues and Solutions

### 1. Chatbot Not Responding

**Problem:** The chatbot doesn't respond when you send a message.

**Solutions:**

#### Check Backend .env File
1. Navigate to the `backend` folder
2. Make sure you have a `.env` file (create it if it doesn't exist)
3. Add your Groq API key:
   ```env
   GROQ_API_KEY=gsk_your_actual_api_key_here
   ```

#### Get a Groq API Key
1. Go to https://console.groq.com/
2. Sign up or log in
3. Navigate to "API Keys" section
4. Click "Create API Key"
5. Copy the key (starts with `gsk_`)
6. Paste it in your `backend/.env` file

#### Verify Backend is Running
1. Make sure the backend server is running:
   ```bash
   cd backend
   npm start
   ```
2. Check the console for any error messages
3. You should see: "Server running on port 5000"

#### Check MongoDB Connection
1. Make sure MongoDB is running (if using local MongoDB)
2. Or verify your MongoDB Atlas connection string in `.env`
3. The backend should show: "MongoDB Connected"

### 2. "API key is not configured" Error

**Problem:** You see an error message about API key not being configured.

**Solution:**
1. Check that `backend/.env` file exists
2. Verify the file contains:
   ```env
   GROQ_API_KEY=gsk_your_actual_key_here
   ```
3. Make sure there are NO spaces around the `=` sign
4. Restart the backend server after adding the key

### 3. "Invalid token" or Authentication Error

**Problem:** Chatbot requests fail with authentication errors.

**Solution:**
1. Make sure you're logged in to the frontend
2. Check browser console for errors
3. Try logging out and logging back in
4. Verify JWT_SECRET is set in backend `.env`

### 4. Network/CORS Errors

**Problem:** Frontend can't connect to backend.

**Solution:**
1. Verify backend is running on port 5000
2. Check that frontend is configured to use `http://localhost:5000/api`
3. Check browser console for CORS errors
4. Verify `vite.config.js` has proxy configuration

### 5. Testing the Chatbot

**Step-by-step test:**

1. **Start Backend:**
   ```bash
   cd backend
   npm install  # if you haven't already
   npm start
   ```

2. **Start Frontend:**
   ```bash
   cd care_circle
   npm install  # if you haven't already
   npm run dev
   ```

3. **Test in Browser:**
   - Open http://localhost:5173 (or the port shown)
   - Log in or register
   - Go to Dashboard
   - Type a message in the chatbot
   - Press Enter or click Send

4. **Check Backend Console:**
   - Look for any error messages
   - Should see "Groq API Error:" if there's an issue

### 6. Verify API Key is Working

Test the API key directly:

```bash
cd backend
node -e "require('dotenv').config(); console.log('API Key set:', !!process.env.GROQ_API_KEY); console.log('Key starts with gsk_:', process.env.GROQ_API_KEY?.startsWith('gsk_'));"
```

### 7. Common Error Messages

| Error Message | Solution |
|--------------|----------|
| "Groq API key is not configured" | Add GROQ_API_KEY to backend/.env |
| "Invalid token" | Log out and log back in |
| "Network error" | Check backend is running |
| "CORS error" | Verify vite.config.js proxy settings |
| "MongoDB connection failed" | Check MongoDB is running/accessible |

### 8. Debug Mode

To see more detailed errors, check:
- Backend console (terminal where you ran `npm start`)
- Browser console (F12 → Console tab)
- Network tab (F12 → Network tab) to see API requests

### Still Not Working?

1. Check all environment variables are set correctly
2. Verify Groq API key is valid and has credits
3. Check MongoDB connection is working
4. Review backend console for specific error messages
5. Check browser console for frontend errors



