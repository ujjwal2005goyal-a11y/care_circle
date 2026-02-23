import React, { useState } from 'react';
import { BookOpen, Heart, AlertCircle, Sparkles, Phone, MessageSquare } from 'lucide-react';

const ResourcesPage = () => {
  const [expandedArticle, setExpandedArticle] = useState(null);

  const articles = [
    {
      title: 'Understanding Anxiety Disorders',
      emoji: '😰',
      icon: AlertCircle,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
      content:
        'Anxiety is a natural response to stress, but when it becomes overwhelming and persistent, it can interfere with daily life. Common symptoms include excessive worry, restlessness, difficulty concentrating, muscle tension, and physical symptoms like rapid heartbeat or sweating.',
      strategies: [
        'Practice deep breathing exercises - inhale for 4 counts, hold for 4, exhale for 4',
        'Regular physical exercise helps reduce anxiety symptoms by releasing endorphins',
        'Maintain a consistent sleep schedule of 7-9 hours per night',
        'Limit caffeine and alcohol intake as they can worsen anxiety',
        'Connect with supportive friends and family members',
        'Try progressive muscle relaxation techniques',
        'Consider cognitive behavioral therapy (CBT) with a professional'
      ]
    },
    {
      title: 'Managing Depression',
      emoji: '😔',
      icon: Heart,
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'from-blue-50 to-indigo-50',
      content:
        "Depression is more than just feeling sad. It affects how you feel, think, and handle daily activities. Symptoms include persistent sadness, loss of interest in activities, changes in appetite or sleep patterns, fatigue, feelings of worthlessness, and difficulty concentrating.",
      strategies: [
        'Seek professional help - therapy and medication can be highly effective',
        'Set small, achievable goals for each day to build momentum',
        'Try to maintain social connections, even when you don\'t feel like it',
        'Engage in activities you used to enjoy, even if motivation is low',
        'Exercise regularly, even a 10-minute walk can help',
        'Practice self-compassion and be patient with your recovery',
        'Maintain a regular routine including meals and sleep times',
        'Avoid making major life decisions when feeling depressed'
      ]
    },
    {
      title: 'Effective Stress Management',
      emoji: '😤',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
      content:
        'Chronic stress can impact both physical and mental health. It can lead to headaches, muscle tension, fatigue, changes in mood, and difficulty sleeping. Learning to manage stress effectively is crucial for overall wellbeing and can prevent burnout.',
      strategies: [
        'Practice mindfulness meditation for 10-15 minutes daily',
        'Use time management techniques to reduce overwhelm',
        'Learn to say no to additional responsibilities when needed',
        'Take regular breaks throughout your day (try the Pomodoro technique)',
        'Engage in hobbies and activities that bring you joy',
        'Practice gratitude journaling',
        'Limit exposure to stressful news and social media',
        'Connect with nature - spend time outdoors regularly'
      ]
    },
    {
      title: 'Building Emotional Resilience',
      emoji: '💪',
      icon: Sparkles,
      color: 'from-teal-500 to-green-500',
      bgColor: 'from-teal-50 to-green-50',
      content:
        "Resilience is the ability to bounce back from difficulties and adapt to change. It doesn't mean avoiding stress or hardship, but rather developing skills to cope effectively. Building resilience helps you navigate life's challenges with greater ease.",
      strategies: [
        'Develop a strong support network of friends and family',
        'Practice optimistic thinking while staying realistic',
        'Accept that change is part of life',
        'Take decisive actions rather than avoiding problems',
        'Learn from past experiences and challenges',
        'Maintain perspective during difficult times',
        'Take care of your physical health',
        'Practice self-reflection and emotional awareness'
      ]
    }
  ];

  return (
    <>
      <style>{`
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

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        .article-card {
          animation: slideUp 0.6s ease-out;
          transition: all 0.4s ease;
        }

        .article-card:hover {
          transform: translateY(-8px);
        }

        .strategy-item {
          animation: slideUp 0.3s ease-out;
          transition: all 0.3s ease;
        }

        .strategy-item:hover {
          transform: translateX(10px);
          background: rgba(255, 255, 255, 0.5);
          padding-left: 15px;
          border-radius: 8px;
        }

        .crisis-card {
          transition: all 0.3s ease;
          animation: pulse 3s infinite;
        }

        .crisis-card:hover {
          transform: scale(1.05);
          animation: none;
        }

        .self-care-card {
          transition: all 0.3s ease;
        }

        .self-care-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.3);
        }

        .floating-bg {
          animation: float 8s ease-in-out infinite;
        }

        .info-banner {
          animation: slideUp 0.7s ease-out;
        }

        .expand-btn {
          transition: all 0.3s ease;
        }

        .expand-btn:hover {
          transform: scale(1.1);
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 30%, #e0f2fe 70%, #dbeafe 100%)',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating Background Elements */}
        <div className="floating-bg" style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />
        <div className="floating-bg" style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          animationDelay: '2s'
        }} />

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Header */}
          <div style={{
            textAlign: 'center',
            marginBottom: '50px',
            animation: 'slideUp 0.6s ease-out'
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '20px'
            }}>
              <BookOpen style={{
                width: '50px',
                height: '50px',
                color: '#8b5cf6'
              }} />
            </div>
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              color: '#1f2937',
              marginBottom: '15px'
            }}>
              Mental Health Resources 📚
            </h2>
            <p style={{
              fontSize: '1.2rem',
              color: '#6b7280',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              Evidence-based information to support your wellness journey
            </p>
          </div>

          {/* Info Banner */}
          <div 
            className="info-banner"
            style={{
              background: 'linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)',
              borderLeft: '6px solid #8b5cf6',
              padding: '30px',
              marginBottom: '50px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.2)'
            }}
          >
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5b21b6',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <Sparkles style={{ width: '28px', height: '28px' }} />
              Knowledge is Power
            </h3>
            <p style={{
              fontSize: '1.1rem',
              color: '#6d28d9',
              lineHeight: '1.7'
            }}>
              Understanding mental health conditions and learning coping strategies is an important step toward wellness. These resources provide evidence-based information to support your journey.
            </p>
          </div>

          {/* Articles Section */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            marginBottom: '50px'
          }}>
            {articles.map((article, idx) => {
              const isExpanded = expandedArticle === idx;
              
              return (
                <div
                  key={idx}
                  className="article-card"
                  style={{
                    background: 'white',
                    borderRadius: '25px',
                    padding: '40px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                    animationDelay: `${idx * 0.15}s`
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '25px',
                    marginBottom: '25px'
                  }}>
                    <div
                      style={{
                        width: '80px',
                        height: '80px',
                        background: `linear-gradient(135deg, #fbbf24, #f97316)`,
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
                      }}
                    >
                      {article.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '2rem',
                        fontWeight: '800',
                        color: '#1f2937',
                        marginBottom: '8px'
                      }}>
                        {article.title}
                      </h3>
                    </div>
                  </div>

                  <p style={{
                    fontSize: '1.05rem',
                    color: '#4b5563',
                    lineHeight: '1.8',
                    marginBottom: '30px'
                  }}>
                    {article.content}
                  </p>

                  <div style={{
                    background: 'linear-gradient(135deg, #fef3c7, #fed7aa)',
                    padding: '30px',
                    borderRadius: '20px',
                    border: '2px solid rgba(0, 0, 0, 0.05)'
                  }}>
                    <h4 style={{
                      fontSize: '1.3rem',
                      fontWeight: '800',
                      color: '#1f2937',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      <Sparkles style={{ width: '24px', height: '24px', color: '#8b5cf6' }} />
                      Helpful Strategies:
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {article.strategies.slice(0, isExpanded ? article.strategies.length : 4).map((strategy, i) => (
                        <div 
                          key={i}
                          className="strategy-item"
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '15px',
                            padding: '12px',
                            borderRadius: '10px',
                            animationDelay: `${i * 0.05}s`
                          }}
                        >
                          <span style={{
                            color: '#8b5cf6',
                            fontWeight: '800',
                            fontSize: '1.5rem',
                            marginTop: '-2px'
                          }}>
                            •
                          </span>
                          <span style={{
                            color: '#374151',
                            fontSize: '1rem',
                            lineHeight: '1.6',
                            flex: 1
                          }}>
                            {strategy}
                          </span>
                        </div>
                      ))}
                    </div>
                    {article.strategies.length > 4 && (
                      <button
                        onClick={() => setExpandedArticle(isExpanded ? null : idx)}
                        className="expand-btn"
                        style={{
                          marginTop: '20px',
                          padding: '12px 24px',
                          background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          fontWeight: '700',
                          cursor: 'pointer',
                          boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)'
                        }}
                      >
                        {isExpanded ? 'Show Less ▲' : `Show ${article.strategies.length - 4} More ▼`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Crisis Resources */}
          <div style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)',
            color: 'white',
            borderRadius: '25px',
            padding: '50px',
            boxShadow: '0 20px 50px rgba(239, 68, 68, 0.3)',
            marginBottom: '40px',
            animation: 'slideUp 1s ease-out'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '25px'
            }}>
              <AlertCircle style={{ width: '40px', height: '40px' }} />
              <h3 style={{
                fontSize: '2.5rem',
                fontWeight: '800'
              }}>
                🆘 Crisis Resources
              </h3>
            </div>
            <p style={{
              fontSize: '1.2rem',
              marginBottom: '35px',
              lineHeight: '1.7'
            }}>
              If you're experiencing a mental health crisis or having thoughts of self-harm, please reach out immediately:
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '30px'
            }}>
              <div 
                className="crisis-card"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  padding: '30px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  border: '2px solid rgba(255, 255, 255, 0.3)'
                }}
              >
                <Phone style={{ width: '40px', height: '40px', margin: '0 auto 15px' }} />
                <p style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>988</p>
                <p style={{ fontSize: '1rem', fontWeight: '600' }}>Suicide & Crisis Lifeline</p>
              </div>

              <div 
                className="crisis-card"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  padding: '30px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  animationDelay: '0.5s'
                }}
              >
                <MessageSquare style={{ width: '40px', height: '40px', margin: '0 auto 15px' }} />
                <p style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>741741</p>
                <p style={{ fontSize: '1rem', fontWeight: '600' }}>Crisis Text Line (Text HOME)</p>
              </div>

              <div 
                className="crisis-card"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  padding: '30px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  animationDelay: '1s'
                }}
              >
                <AlertCircle style={{ width: '40px', height: '40px', margin: '0 auto 15px' }} />
                <p style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>911</p>
                <p style={{ fontSize: '1rem', fontWeight: '600' }}>Emergency Services</p>
              </div>
            </div>

            <p style={{
              fontSize: '1.1rem',
              textAlign: 'center',
              fontWeight: '600'
            }}>
              💙 You are not alone. Help is available 24/7.
            </p>
          </div>

          {/* Self-Care Tips */}
          <div style={{
            background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
            color: 'white',
            borderRadius: '25px',
            padding: '50px',
            boxShadow: '0 20px 50px rgba(16, 185, 129, 0.3)',
            animation: 'slideUp 1.2s ease-out'
          }}>
            <h3 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '35px',
              textAlign: 'center'
            }}>
              🌱 Daily Self-Care Tips
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '25px'
            }}>
              {[
                { title: 'Physical Wellness', desc: 'Exercise 30 mins daily, eat nutritious meals, stay hydrated, get 7-9 hours of sleep', emoji: '💪' },
                { title: 'Mental Wellness', desc: 'Practice mindfulness, limit screen time, journal your thoughts, engage in hobbies', emoji: '🧠' },
                { title: 'Social Wellness', desc: 'Connect with loved ones, join support groups, set healthy boundaries, ask for help', emoji: '👥' },
                { title: 'Emotional Wellness', desc: 'Express your feelings, practice gratitude, be kind to yourself, celebrate small wins', emoji: '❤️' }
              ].map((tip, idx) => (
                <div 
                  key={idx}
                  className="self-care-card"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    padding: '30px',
                    borderRadius: '20px',
                    border: '2px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <div style={{
                    fontSize: '3rem',
                    marginBottom: '15px',
                    textAlign: 'center'
                  }}>
                    {tip.emoji}
                  </div>
                  <h4 style={{
                    fontSize: '1.3rem',
                    fontWeight: '800',
                    marginBottom: '12px',
                    textAlign: 'center'
                  }}>
                    {tip.title}
                  </h4>
                  <p style={{
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    textAlign: 'center'
                  }}>
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResourcesPage;