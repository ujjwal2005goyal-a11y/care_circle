// Quick test script to verify chatbot setup
require('dotenv').config();

console.log('\n=== Chatbot Setup Test ===\n');

// Check environment variables
console.log('1. Checking environment variables...');
const hasApiKey = !!process.env.GROQ_API_KEY;
const hasJwtSecret = !!process.env.JWT_SECRET;
const hasMongoUri = !!process.env.MONGODB_URI;

console.log(`   GROQ_API_KEY: ${hasApiKey ? '✅ Set' : '❌ NOT SET'}`);
if (hasApiKey) {
  const key = process.env.GROQ_API_KEY;
  console.log(`   Key format: ${key.startsWith('gsk_') ? '✅ Valid (starts with gsk_)' : '⚠️  Unexpected format'}`);
  console.log(`   Key length: ${key.length} characters`);
}

console.log(`   JWT_SECRET: ${hasJwtSecret ? '✅ Set' : '⚠️  Not set (using default)'}`);
console.log(`   MONGODB_URI: ${hasMongoUri ? '✅ Set' : '❌ NOT SET'}`);

// Check if Groq SDK is installed
console.log('\n2. Checking dependencies...');
try {
  const Groq = require('groq-sdk');
  console.log('   ✅ groq-sdk is installed');
  
  if (hasApiKey) {
    console.log('\n3. Testing Groq API connection...');
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
    
    // Test API call
    groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant. Respond with just "Hello, I am working!"'
        },
        {
          role: 'user',
          content: 'Say hello'
        }
      ],
      model: 'llama-3.1-70b-versatile',
      max_tokens: 20,
    })
    .then(response => {
      console.log('   ✅ Groq API is working!');
      console.log(`   Response: ${response.choices[0]?.message?.content || 'No content'}`);
      console.log('\n✅ All tests passed! Your chatbot should work.\n');
      process.exit(0);
    })
    .catch(error => {
      console.log('   ❌ Groq API test failed');
      console.log(`   Error: ${error.message}`);
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        console.log('   → Your API key might be invalid. Check it at https://console.groq.com/');
      }
      console.log('\n❌ API test failed. Please check your GROQ_API_KEY.\n');
      process.exit(1);
    });
  } else {
    console.log('\n⚠️  Cannot test API - GROQ_API_KEY is not set');
    console.log('   → Get your API key at https://console.groq.com/');
    console.log('   → Add it to backend/.env file\n');
    process.exit(1);
  }
} catch (error) {
  console.log('   ❌ groq-sdk is NOT installed');
  console.log('   → Run: cd backend && npm install\n');
  process.exit(1);
}



