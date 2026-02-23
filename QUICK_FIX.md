# Quick Fix: Make Chatbot Work

## Step 1: Get Your Groq API Key

1. Go to https://console.groq.com/
2. Sign up or log in (it's free!)
3. Click on "API Keys" in the sidebar
4. Click "Create API Key"
5. Copy the key (it starts with `gsk_`)

## Step 2: Add API Key to Backend

1. Open `backend/.env` file
2. Find the line: `GROQ_API_KEY=your-groq-api-key-here`
3. Replace `your-groq-api-key-here` with your actual key from Step 1
4. Save the file

Example:
```env
GROQ_API_KEY=gsk_abc123xyz789...
```

## Step 3: Restart Backend Server

1. Stop the backend server (Ctrl+C in the terminal)
2. Start it again:
   ```bash
   cd backend
   npm start
   ```

## Step 4: Test the Chatbot

1. Make sure frontend is running
2. Log in to your account
3. Go to Dashboard
4. Type a message in the chatbot
5. It should work now! 🎉

## Still Not Working?

### Check Backend Console
Look at the terminal where you ran `npm start`. You should see:
- ✅ "Server running on port 5000"
- ✅ "MongoDB Connected"
- ❌ If you see errors about API key, go back to Step 2

### Check Browser Console
1. Press F12 in your browser
2. Go to "Console" tab
3. Look for any red error messages
4. Common errors:
   - "Failed to fetch" → Backend not running
   - "401 Unauthorized" → Need to log in again
   - "API key" → Go back to Step 2

### Verify API Key Format
Your API key should:
- Start with `gsk_`
- Be about 50+ characters long
- Have no spaces or quotes around it in .env file

### Test API Key Directly
```bash
cd backend
node -e "require('dotenv').config(); console.log('Key exists:', !!process.env.GROQ_API_KEY);"
```

Should output: `Key exists: true`

## Need More Help?

See `CHATBOT_TROUBLESHOOTING.md` for detailed troubleshooting steps.



