import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Users, Bot, Send, Stethoscope, Home, MessageCircle, Sparkles, Menu, X, Activity } from "lucide-react";
import { chatbotAPI } from "../utils/api";

const CareCircleDashboard = ({ user, moodScore, communityCount, aiSessionCount, onNavigate }) => {
  const navigate = useNavigate();
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const response = await chatbotAPI.getHistory();
      if (response.messages && response.messages.length > 0) {
        setAiMessages(response.messages);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const sendAiMessage = async () => {
    if (!aiInput.trim() || isAiLoading) return;

    const userMessage = { role: "user", content: aiInput };
    setAiMessages((prev) => [...prev, userMessage]);
    const currentInput = aiInput;
    setAiInput("");
    setIsAiLoading(true);

    try {
      const response = await chatbotAPI.sendMessage(currentInput);
      if (response.response) {
        setAiMessages((prev) => [...prev, response.response]);
      } else {
        throw new Error('No response from server');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Provide user-friendly error messages
      let errorMessage = "I'm sorry, I'm having trouble connecting right now. Please try again later.";
      
      if (error.message) {
        if (error.message.includes('API key') || error.message.includes('GROQ_API_KEY')) {
          errorMessage = "⚠️ Chatbot is not configured. Please set up your Groq API key in the backend .env file. See CHATBOT_TROUBLESHOOTING.md for instructions.";
        } else if (error.message.includes('401') || error.message.includes('Unauthorized')) {
          errorMessage = "⚠️ Authentication error. Please log out and log back in.";
        } else if (error.message.includes('Network') || error.message.includes('Failed to fetch')) {
          errorMessage = "⚠️ Cannot connect to server. Please make sure the backend is running on port 5000.";
        } else {
          errorMessage = `⚠️ ${error.message}`;
        }
      }
      
      const errorResponse = {
        role: "assistant",
        content: errorMessage
      };
      setAiMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages]);

  const navItems = [
    { id: "home", label: "Home", icon: Home, path: "/dashboard" },
    { id: "community", label: "Community", icon: MessageCircle, path: "/community" },
    { id: "wellness", label: "Wellness Tips", icon: Sparkles, path: "/tips" },
    { id: "help", label: "Get Help", icon: Heart, path: "/tips" }
  ];

  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
    } else if (onNavigate) {
      onNavigate(item.id);
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .stat-card {
          animation: slideUp 0.6s ease-out;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-8px);
        }

        .nav-item {
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-item::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 3px;
          background: linear-gradient(to right, #14b8a6, #10b981);
          transition: width 0.3s ease;
        }

        .nav-item:hover::after,
        .nav-item.active::after {
          width: 100%;
        }

        .quick-action {
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .quick-action::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.6s;
        }

        .quick-action:hover::before {
          left: 100%;
        }

        .quick-action:hover {
          transform: translateY(-5px);
        }

        .chat-message {
          animation: slideUp 0.3s ease-out;
        }

        .send-btn {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .send-btn:hover {
          transform: scale(1.05);
        }

        .input-field {
          transition: all 0.3s ease;
        }

        .input-field:focus {
          transform: translateY(-2px);
        }

        .typing-dot {
          animation: bounce 1.4s infinite ease-in-out;
        }

        .typing-dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing-dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        .floating-bg {
          animation: float 8s ease-in-out infinite;
        }

        .logo-pulse {
          animation: pulse 2s infinite;
        }

        .gradient-text {
          background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 30%, #e0f2fe 70%, #dbeafe 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Elements */}
        <div className="floating-bg" style={{
          position: 'absolute',
          top: '5%',
          left: '3%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />
        <div className="floating-bg" style={{
          position: 'absolute',
          top: '40%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          animationDelay: '2s'
        }} />
        <div className="floating-bg" style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          animationDelay: '4s'
        }} />

        {/* Navigation Bar */}
        <nav style={{
          background: 'white',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          borderBottom: '1px solid #e5e7eb'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 20px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '80px'
            }}>
              {/* Logo */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer'
              }}>
                <div className="logo-pulse" style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(20, 184, 166, 0.3)'
                }}>
                  <Heart style={{ width: '28px', height: '28px', color: 'white' }} fill="white" />
                </div>
                <div>
                  <h1 style={{
                    fontSize: '1.6rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Care Circle
                  </h1>
                  <p style={{
                    fontSize: '0.7rem',
                    color: '#6b7280',
                    fontWeight: '600',
                    marginTop: '-4px'
                  }}>
                    Your Wellness Journey
                  </p>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center'
              }}>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id || window.location.pathname === item.path;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item)}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 20px',
                        background: isActive ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)' : 'transparent',
                        color: isActive ? '#047857' : '#6b7280',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      <Icon style={{ width: '20px', height: '20px' }} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px 20px',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Welcome Section */}
          <div style={{
            marginBottom: '40px',
            animation: 'slideUp 0.6s ease-out'
          }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: '800',
              color: '#1f2937',
              marginBottom: '8px'
            }}>
              Welcome back, <span className="gradient-text">{user?.name || 'User'}</span>! 👋
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#6b7280'
            }}>
              Here's your wellness overview for today
            </p>
          </div>

          {/* Stats Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '25px',
            marginBottom: '40px'
          }}>
            {/* Mood Card */}
            <div className="stat-card" style={{
              background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
              padding: '30px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(236, 72, 153, 0.3)',
              color: 'white',
              animationDelay: '0.1s'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Current Mood</h3>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Heart style={{ width: '28px', height: '28px' }} />
                </div>
              </div>
              <p style={{
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '8px'
              }}>
                {moodScore || 'N/A'}/10
              </p>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1rem'
              }}>
                {moodScore >= 7 ? "🌟 Feeling great!" : moodScore >= 4 ? "💪 Hanging in there" : "🤗 Need support?"}
              </p>
            </div>

            {/* Community Card */}
            <div className="stat-card" style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
              padding: '30px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
              color: 'white',
              animationDelay: '0.2s'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Community</h3>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Users style={{ width: '28px', height: '28px' }} />
                </div>
              </div>
              <p style={{
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '8px'
              }}>
                {communityCount || 0}
              </p>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1rem'
              }}>
                💬 Messages shared
              </p>
            </div>

            {/* AI Sessions Card */}
            <div className="stat-card" style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
              padding: '30px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)',
              color: 'white',
              animationDelay: '0.3s'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>AI Sessions</h3>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Bot style={{ width: '28px', height: '28px' }} />
                </div>
              </div>
              <p style={{
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '8px'
              }}>
                {aiSessionCount || aiMessages.length > 0 ? 1 : 0}
              </p>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1rem'
              }}>
                🤖 Conversations today
              </p>
            </div>
          </div>

          {/* AI Chat Section */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            padding: '35px',
            marginBottom: '40px',
            animation: 'slideUp 0.8s ease-out'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '25px'
            }}>
              <div style={{
                width: '55px',
                height: '55px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)'
              }}>
                <Bot style={{ width: '32px', height: '32px', color: 'white' }} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.8rem',
                  fontWeight: '800',
                  color: '#1f2937',
                  marginBottom: '4px'
                }}>
                  AI Mental Health Support
                </h3>
                <p style={{
                  color: '#6b7280',
                  fontSize: '1rem'
                }}>
                  Chat with our compassionate AI assistant anytime
                </p>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(to bottom, #f9fafb 0%, #ffffff 100%)',
              borderRadius: '15px',
              height: '450px',
              display: 'flex',
              flexDirection: 'column',
              border: '2px solid #f3f4f6'
            }}>
              {/* Messages */}
              <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '25px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px'
              }}>
                {aiMessages.length === 0 && (
                  <div style={{
                    textAlign: 'center',
                    color: '#9ca3af',
                    marginTop: '80px'
                  }}>
                    <Bot style={{
                      width: '80px',
                      height: '80px',
                      margin: '0 auto 20px',
                      color: '#c4b5fd'
                    }} />
                    <p style={{
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      marginBottom: '8px',
                      color: '#6b7280'
                    }}>
                      Your AI companion is here to listen
                    </p>
                    <p style={{ fontSize: '0.95rem' }}>
                      Share your thoughts, feelings, or concerns
                    </p>
                  </div>
                )}

                {aiMessages.map((msg, i) => (
                  <div
                    key={i}
                    className="chat-message"
                    style={{
                      display: 'flex',
                      justifyContent: msg.role === "user" ? 'flex-end' : 'flex-start'
                    }}
                  >
                    <div style={{
                      maxWidth: '75%',
                      padding: '14px 18px',
                      borderRadius: msg.role === "user" ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      background: msg.role === "user"
                        ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                        : 'white',
                      color: msg.role === "user" ? 'white' : '#1f2937',
                      boxShadow: msg.role === "user"
                        ? '0 4px 15px rgba(139, 92, 246, 0.3)'
                        : '0 2px 10px rgba(0, 0, 0, 0.08)',
                      border: msg.role === "user" ? 'none' : '1px solid #e5e7eb',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}>
                      {msg.content}
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isAiLoading && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div style={{
                      background: 'white',
                      border: '1px solid #e5e7eb',
                      padding: '14px 18px',
                      borderRadius: '18px 18px 18px 4px',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)'
                    }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <div className="typing-dot" style={{
                          width: '8px',
                          height: '8px',
                          background: '#8b5cf6',
                          borderRadius: '50%'
                        }} />
                        <div className="typing-dot" style={{
                          width: '8px',
                          height: '8px',
                          background: '#8b5cf6',
                          borderRadius: '50%'
                        }} />
                        <div className="typing-dot" style={{
                          width: '8px',
                          height: '8px',
                          background: '#8b5cf6',
                          borderRadius: '50%'
                        }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div style={{
                padding: '20px',
                borderTop: '2px solid #f3f4f6',
                background: 'white',
                borderBottomLeftRadius: '15px',
                borderBottomRightRadius: '15px'
              }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendAiMessage()}
                    placeholder="Type your message..."
                    className="input-field"
                    disabled={isAiLoading}
                    style={{
                      flex: 1,
                      padding: '14px 18px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                  <button
                    onClick={sendAiMessage}
                    disabled={isAiLoading}
                    className="send-btn"
                    style={{
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                      color: 'white',
                      padding: '14px 24px',
                      borderRadius: '12px',
                      border: 'none',
                      cursor: isAiLoading ? 'not-allowed' : 'pointer',
                      opacity: isAiLoading ? 0.6 : 1,
                      boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Send style={{ width: '20px', height: '20px' }} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '25px',
            animation: 'slideUp 1s ease-out'
          }}>
            <button
              onClick={() => navigate('/community')}
              className="quick-action"
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                padding: '35px',
                borderRadius: '20px',
                color: 'white',
                textAlign: 'left',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)'
              }}
            >
              <Users style={{ width: '48px', height: '48px', marginBottom: '15px' }} />
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                marginBottom: '10px'
              }}>
                Join Community
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.95)',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Connect with others on their wellness journey
              </p>
            </button>

            <button
              onClick={() => navigate('/tips')}
              className="quick-action"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
                padding: '35px',
                borderRadius: '20px',
                color: 'white',
                textAlign: 'left',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)'
              }}
            >
              <Stethoscope style={{ width: '48px', height: '48px', marginBottom: '15px' }} />
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                marginBottom: '10px'
              }}>
                Consult Professionals
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.95)',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Book a session with licensed therapists
              </p>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CareCircleDashboard;