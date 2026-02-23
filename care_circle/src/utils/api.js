const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Helper function to get auth token
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'Request failed');
  }

  return response.json();
};

// Auth API
export const authAPI = {
  register: (name, email, password) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  verify: () => apiRequest('/auth/verify'),
};

// Mood API
export const moodAPI = {
  getMoodScores: () => apiRequest('/mood'),
  addMoodScore: (score) =>
    apiRequest('/mood', {
      method: 'POST',
      body: JSON.stringify({ score }),
    }),
  getLatestMood: () => apiRequest('/mood/latest'),
};

// Community API
export const communityAPI = {
  getMessages: () => apiRequest('/community'),
  sendMessage: (text) =>
    apiRequest('/community', {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),
};

// Chatbot API
export const chatbotAPI = {
  getSession: () => apiRequest('/chatbot/session'),
  sendMessage: (message) =>
    apiRequest('/chatbot/message', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
  getHistory: () => apiRequest('/chatbot/history'),
  clearSession: () =>
    apiRequest('/chatbot/session', {
      method: 'DELETE',
    }),
};



