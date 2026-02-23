// App.js - Main App Component with Routing
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import pages
import AuthPage from './pages/auth';
import MainLayout from './components/MainLayout';
import DashboardPage from './pages/dashboard';
import   CareCircleCommunity from './pages/community';
import ResourcesPage from './pages/resource';
import PsychiatristsPage from './pages/tips';
import ReliefPage from './pages/relief';
import ErrorBoundary from "./pages/ErrorBoundary";


// Import API utilities
import { authAPI, moodAPI, communityAPI } from './utils/api';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [moodScore, setMoodScore] = useState(null);
  const [communityMessages, setCommunityMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      verifyAndLoadUser();
    } else {
      setIsLoading(false);
    }
  }, []);

  const verifyAndLoadUser = async () => {
    try {
      const response = await authAPI.verify();
      if (response.user) {
        setCurrentUser({
          id: response.user._id,
          name: response.user.name,
          email: response.user.email
        });
        await loadUserData();
      }
    } catch (error) {
      console.error('Error verifying token:', error);
      localStorage.removeItem('token');
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const moodResponse = await moodAPI.getLatestMood();
      if (moodResponse.moodScore) {
        setMoodScore(moodResponse.moodScore.score);
      }

      const messagesResponse = await communityAPI.getMessages();
      if (messagesResponse.messages) {
        setCommunityMessages(messagesResponse.messages);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogin = async (user) => {
    setCurrentUser(user);
    await loadUserData();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    setMoodScore(null);
    setCommunityMessages([]);
  };

  const handleUpdateMood = async (score) => {
    try {
      await moodAPI.addMoodScore(score);
      setMoodScore(score);
    } catch (error) {
      console.error('Error updating mood:', error);
      setMoodScore(score);
    }
  };

  const handleSendCommunityMessage = async (text) => {
    try {
      const response = await communityAPI.sendMessage(text);
      if (response.data) {
        setCommunityMessages((prev) => [...prev, response.data]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const newMessage = {
        id: Date.now(),
        user: currentUser.name,
        text: text,
        timestamp: Date.now()
      };
      setCommunityMessages((prev) => [...prev, newMessage]);
    }
  };

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Route - Auth */}
        <Route 
          path="/auth" 
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthPage onLogin={handleLogin} />
            )
          } 
        />

        {/* Protected Routes - All wrapped in MainLayout */}
        <Route
          path="/*"
          element={
            currentUser ? (
              <MainLayout user={currentUser} onLogout={handleLogout}>
                <Routes>
                  <Route
                    path="/dashboard"
                    element={
                      <DashboardPage
                        user={currentUser}
                        moodScore={moodScore}
                        communityCount={communityMessages.length}
                        aiSessionCount={0}
                      />
                    }
                  />

                  <Route
                    path="/community"
                    element={
                      < CareCircleCommunity
                        user={currentUser}
                        messages={communityMessages}
                        onSendMessage={handleSendCommunityMessage}
                      />
                    }
                  />

                  <Route
  path="/resources"
  element={
    <ErrorBoundary>
      <ResourcesPage />
    </ErrorBoundary>
  }
/>


                  <Route
                    path="/doctors"
                    element={<PsychiatristsPage />}
                  />

                  <Route
                    path="/mood"
                    element={
                      <ReliefPage
                        moodScore={moodScore}
                        onUpdateMood={handleUpdateMood}
                      />
                    }
                  />

                  {/* Default redirect to dashboard */}
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </MainLayout>
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default App;