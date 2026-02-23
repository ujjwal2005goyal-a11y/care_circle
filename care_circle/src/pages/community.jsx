import { useState, useRef, useEffect } from "react";
import { Users, Send, Home, Heart, MessageCircle, Sparkles, Menu, X } from "lucide-react";

const CareCircleCommunity = () => {
  const [chatMessage, setChatMessage] = useState("");
  const [user] = useState({ name: "You" });
  const [activeTab, setActiveTab] = useState("community");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Community rooms with their own messages
  const [rooms] = useState([
    {
      id: 1,
      name: "Anxiety Support",
      description: "Share experiences and coping strategies",
      icon: "🧘",
      gradient: ["#a855f7", "#ec4899"],
      members: 342,
      messages: [
        { id: 1, user: "Sarah J.", text: "Deep breathing exercises really helped me today during a panic attack", timestamp: new Date(Date.now() - 3600000) },
        { id: 2, user: "Mike R.", text: "That's great Sarah! I've been practicing the 4-7-8 technique", timestamp: new Date(Date.now() - 3000000) }
      ]
    },
    {
      id: 2,
      name: "Depression Warriors",
      description: "Supporting each other through tough times",
      icon: "🌈",
      gradient: ["#3b82f6", "#06b6d4"],
      members: 428,
      messages: [
        { id: 1, user: "Emma L.", text: "Small wins today - I got out of bed and made breakfast 💙", timestamp: new Date(Date.now() - 2400000) },
        { id: 2, user: "James K.", text: "That's huge Emma! Every step counts.", timestamp: new Date(Date.now() - 1800000) }
      ]
    },
    {
      id: 3,
      name: "Mindfulness & Meditation",
      description: "Practice presence and inner peace together",
      icon: "🧘‍♀️",
      gradient: ["#22c55e", "#14b8a6"],
      members: 567,
      messages: [
        { id: 1, user: "Lisa M.", text: "Just finished a 20-minute guided meditation. Feeling centered ✨", timestamp: new Date(Date.now() - 1200000) }
      ]
    },
    {
      id: 4,
      name: "Parents Support Network",
      description: "For parents navigating mental health",
      icon: "👨‍👩‍👧‍👦",
      gradient:["#22c55e", "#14b8a6"],
      members: 289,
      messages: [
        { id: 1, user: "Rachel P.", text: "Balancing self-care and parenting is so challenging", timestamp: new Date(Date.now() - 900000) },
        { id: 2, user: "David S.", text: "You're not alone Rachel. We're all learning together", timestamp: new Date(Date.now() - 600000) }
      ]
    },
    {
      id: 5,
      name: "LGBTQ+ Safe Space",
      description: "Affirming and supportive community",
      icon: "🏳️‍🌈",
      gradient: ["#ec4899", "#a855f7"],
      members: 412,
      messages: [
        { id: 1, user: "Alex T.", text: "Coming out to my therapist today felt liberating", timestamp: new Date(Date.now() - 7200000) },
        { id: 2, user: "Jordan M.", text: "So proud of you Alex! 🌟", timestamp: new Date(Date.now() - 6600000) }
      ]
    },
    {
      id: 6,
      name: "Recovery & Healing",
      description: "Journey to wellness and self-discovery",
      icon: "🌱",
      gradient: ["#10b981", "#22c55e"],
      members: 523,
      messages: [
        { id: 1, user: "Nicole W.", text: "6 months clean today! Never thought I'd make it here", timestamp: new Date(Date.now() - 4800000) },
        { id: 2, user: "Chris B.", text: "Incredible Nicole! You're an inspiration 💚", timestamp: new Date(Date.now() - 4200000) }
      ]
    }
  ]);

  const [roomMessages, setRoomMessages] = useState(
    rooms.reduce((acc, room) => {
      acc[room.id] = [...room.messages];
      return acc;
    }, {})
  );

  const handleSend = () => {
    if (chatMessage.trim() && selectedRoom) {
      const newMessage = {
        id: roomMessages[selectedRoom].length + 1,
        user: user.name,
        text: chatMessage,
        timestamp: new Date()
      };
      setRoomMessages({
        ...roomMessages,
        [selectedRoom]: [...roomMessages[selectedRoom], newMessage]
      });
      setChatMessage("");
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [roomMessages, selectedRoom]);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "community", label: "Community", icon: MessageCircle },
    { id: "wellness", label: "Wellness Tips", icon: Sparkles },
    { id: "help", label: "Get Help", icon: Heart }
  ];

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
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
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
          50% { transform: translateY(-10px); }
        }

        .message-bubble {
          animation: slideUp 0.3s ease-out;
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

        .send-btn {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .send-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.4s, height 0.4s;
        }

        .send-btn:hover::before {
          width: 200px;
          height: 200px;
        }

        .send-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(20, 184, 166, 0.4);
        }

        .input-field {
          transition: all 0.3s ease;
        }

        .input-field:focus {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(20, 184, 166, 0.2);
        }

        .chat-container {
          animation: fadeIn 0.5s ease-out;
        }

        .empty-state {
          animation: float 3s ease-in-out infinite;
        }

        .info-banner {
          animation: slideUp 0.6s ease-out;
        }

        @media (max-width: 768px) {
          .mobile-menu {
            animation: slideInRight 0.3s ease-out;
          }
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 50%, #e0f2fe 100%)',
        position: 'relative'
      }}>
        {/* Decorative Background Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(20, 184, 166, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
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
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(20, 184, 166, 0.3)',
                  animation: 'pulse 2s infinite'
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
                    Your Wellness Community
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
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className="nav-item"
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

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  display: 'none',
                  padding: '10px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#14b8a6'
                }}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 20px',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '40px',
            animation: 'slideUp 0.6s ease-out'
          }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: '800',
              color: '#1f2937',
              marginBottom: '12px'
            }}>
              {selectedRoom ? rooms.find(r => r.id === selectedRoom)?.name : 'Community Support'} 💬
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#6b7280',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              {selectedRoom 
                ? rooms.find(r => r.id === selectedRoom)?.description 
                : 'Choose a support group to join and start connecting'}
            </p>
          </div>

          {/* Info Banner */}
          <div 
            className="info-banner"
            style={{
              background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
              borderLeft: '5px solid #3b82f6',
              padding: '20px 25px',
              marginBottom: '30px',
              borderRadius: '15px',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.15)'
            }}
          >
            <p style={{
              fontSize: '0.95rem',
              color: '#1e40af',
              lineHeight: '1.6'
            }}>
              <strong style={{ fontWeight: '700' }}>💙 Safe Space Guidelines:</strong> All messages are visible to the community. Please be supportive, kind, and respectful. Your words have power.
            </p>
          </div>

          {/* Room Selection or Chat Container */}
          {!selectedRoom ? (
            // Room Selection Grid
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '25px',
              animation: 'fadeIn 0.6s ease-out'
            }}>
              {rooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room.id)}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '30px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: '2px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
                    e.currentTarget.style.borderColor = '#14b8a6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  <div style={{
                    fontSize: '3.5rem',
                    marginBottom: '15px',
                    textAlign: 'center'
                  }}>
                    {room.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '10px',
                    textAlign: 'center'
                  }}>
                    {room.name}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#6b7280',
                    marginBottom: '20px',
                    textAlign: 'center',
                    lineHeight: '1.5'
                  }}>
                    {room.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: `linear-gradient(
  135deg,
  ${room.gradient?.[0] ?? "#14b8a6"} 0%,
  ${room.gradient?.[1] ?? "#10b981"} 100%
)`,
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    <Users style={{ width: '18px', height: '18px' }} />
                    <span>{room.members} members</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Chat Container
            <div>
              <button
                onClick={() => setSelectedRoom(null)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  background: 'white',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#6b7280',
                  cursor: 'pointer',
                  marginBottom: '20px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#14b8a6';
                  e.currentTarget.style.color = '#14b8a6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#6b7280';
                }}
              >
                ← Back to Rooms
              </button>

              <div 
                className="chat-container"
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
                  height: '650px',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                {/* Chat Header */}
                <div style={{
                  background: `linear-gradient(135deg, ${rooms.find(r => r.id === selectedRoom)?.color.split(' ')[1]} 0%, ${rooms.find(r => r.id === selectedRoom)?.color.split(' ')[3].replace('to-', '')} 100%)`,
                  padding: '25px',
                  borderTopLeftRadius: '20px',
                  borderTopRightRadius: '20px'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      fontSize: '2.5rem'
                    }}>
                      {rooms.find(r => r.id === selectedRoom)?.icon}
                    </div>
                    <div>
                      <h3 style={{
                        color: 'white',
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        marginBottom: '2px'
                      }}>
                        {rooms.find(r => r.id === selectedRoom)?.name}
                      </h3>
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: '0.85rem'
                      }}>
                        {roomMessages[selectedRoom]?.length || 0} messages • {rooms.find(r => r.id === selectedRoom)?.members} members
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '30px',
                  background: 'linear-gradient(to bottom, #f9fafb 0%, #ffffff 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }}>
                  {(!roomMessages[selectedRoom] || roomMessages[selectedRoom].length === 0) && (
                    <div 
                      className="empty-state"
                      style={{
                        textAlign: 'center',
                        color: '#9ca3af',
                        marginTop: '100px'
                      }}
                    >
                      <MessageCircle style={{ 
                        width: '80px', 
                        height: '80px', 
                        margin: '0 auto 20px',
                        color: '#cbd5e1'
                      }} />
                      <p style={{
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        marginBottom: '8px',
                        color: '#6b7280'
                      }}>
                        Start the conversation!
                      </p>
                      <p style={{ fontSize: '0.95rem' }}>
                        Be the first to share in this room
                      </p>
                    </div>
                  )}

                  {roomMessages[selectedRoom]?.map((msg) => {
                    const isYou = msg.user === user?.name;

                    return (
                      <div
                        key={msg.id}
                        className="message-bubble"
                        style={{
                          display: 'flex',
                          justifyContent: isYou ? 'flex-end' : 'flex-start',
                          animation: `${isYou ? 'slideInRight' : 'slideInLeft'} 0.4s ease-out`
                        }}
                      >
                        <div style={{
                          maxWidth: '70%',
                          background: isYou 
                            ? 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)' 
                            : 'white',
                          color: isYou ? 'white' : '#1f2937',
                          padding: '16px 20px',
                          borderRadius: isYou ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                          boxShadow: isYou 
                            ? '0 4px 15px rgba(20, 184, 166, 0.3)' 
                            : '0 4px 15px rgba(0, 0, 0, 0.08)',
                          border: isYou ? 'none' : '1px solid #e5e7eb'
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            marginBottom: '8px'
                          }}>
                            <span style={{
                              fontSize: '0.85rem',
                              fontWeight: '700',
                              color: isYou ? 'rgba(255, 255, 255, 0.95)' : '#14b8a6'
                            }}>
                              {isYou ? "You" : msg.user}
                            </span>
                            <span style={{
                              fontSize: '0.75rem',
                              color: isYou ? 'rgba(255, 255, 255, 0.7)' : '#9ca3af'
                            }}>
                              {new Date(msg.timestamp).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <p style={{
                            fontSize: '0.95rem',
                            lineHeight: '1.5',
                            margin: 0
                          }}>
                            {msg.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div style={{
                  padding: '25px',
                  borderTop: '2px solid #f3f4f6',
                  background: 'white',
                  borderBottomLeftRadius: '20px',
                  borderBottomRightRadius: '20px'
                }}>
                  <div style={{
                    display: 'flex',
                    gap: '12px'
                  }}>
                    <input
                      type="text"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Share your thoughts with the community..."
                      className="input-field"
                      style={{
                        flex: 1,
                        padding: '16px 20px',
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        fontSize: '0.95rem',
                        outline: 'none',
                        transition: 'all 0.3s ease'
                      }}
                    />
                    <button
                      onClick={handleSend}
                      className="send-btn"
                      style={{
                        background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                        color: 'white',
                        padding: '16px 24px',
                        borderRadius: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 15px rgba(20, 184, 166, 0.3)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      <Send style={{ width: '20px', height: '20px' }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CareCircleCommunity;