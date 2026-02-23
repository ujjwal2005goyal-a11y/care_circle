import { useState } from "react";

const ReliefPage = ({ moodScore, onUpdateMood }) => {
  const [localMood, setLocalMood] = useState(moodScore || 5);
  const [sleepQuality, setSleepQuality] = useState("");
  const [energyLevel, setEnergyLevel] = useState("");
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);

  const handleSave = () => {
    if (onUpdateMood) {
      onUpdateMood(localMood);
    }
    setShowSaveConfirmation(true);
    setTimeout(() => setShowSaveConfirmation(false), 3000);
  };

  const getMoodEmoji = (mood) => {
    if (mood <= 2) return "😢";
    if (mood <= 4) return "😔";
    if (mood <= 6) return "😐";
    if (mood <= 8) return "🙂";
    return "😊";
  };

  const getMoodColor = (mood) => {
    if (mood <= 3) return "#ef4444";
    if (mood <= 5) return "#f59e0b";
    if (mood <= 7) return "#eab308";
    return "#10b981";
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes slideIn {
          from {
            transform: translateX(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .slide-in {
          animation: slideIn 0.5s ease-out;
        }

        .float {
          animation: float 3s ease-in-out infinite;
        }

        .mood-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .mood-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }

        .mood-card:hover::before {
          left: 100%;
        }

        .mood-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .mood-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 12px;
          border-radius: 10px;
          outline: none;
          transition: all 0.3s;
        }

        .mood-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(147, 51, 234, 0.5);
          transition: all 0.2s;
          border: 3px solid white;
        }

        .mood-slider::-webkit-slider-thumb:hover {
          transform: scale(1.3);
          box-shadow: 0 6px 20px rgba(147, 51, 234, 0.7);
        }

        .mood-slider::-webkit-slider-thumb:active {
          transform: scale(1.1);
        }

        .mood-slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(147, 51, 234, 0.5);
          transition: all 0.2s;
        }

        .mood-slider::-moz-range-thumb:hover {
          transform: scale(1.3);
          box-shadow: 0 6px 20px rgba(147, 51, 234, 0.7);
        }

        .radio-option {
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .radio-option::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 4px;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          border-radius: 0 4px 4px 0;
          transform: scaleY(0);
          transition: transform 0.25s;
        }

        .radio-option:hover::before {
          transform: scaleY(1);
        }

        .radio-option:hover {
          background: linear-gradient(to right, #f9fafb, #ffffff);
          transform: translateX(8px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .radio-option input[type="radio"]:checked ~ span {
          color: #9333ea;
          font-weight: 600;
        }

        .radio-option input[type="radio"] {
          accent-color: #9333ea;
          cursor: pointer;
        }

        .save-button {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .save-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .save-button:hover::before {
          width: 400px;
          height: 400px;
        }

        .save-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 40px rgba(147, 51, 234, 0.4);
        }

        .save-button:active {
          transform: scale(0.98);
        }

        .insight-box {
          animation: fadeIn 0.5s ease-out;
          border-width: 2px;
          transition: all 0.3s ease;
          position: relative;
        }

        .insight-box::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 0.5rem;
          background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.5), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .insight-box:hover::after {
          opacity: 1;
        }

        .insight-box:hover {
          transform: scale(1.02);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .gradient-border {
          position: relative;
          background: white;
          border-radius: 0.5rem;
          transition: all 0.3s;
        }

        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 0.5rem;
          padding: 2px;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .gradient-border:hover::before {
          opacity: 1;
        }

        .gradient-border:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(147, 51, 234, 0.2);
        }

        .emoji-float {
          display: inline-block;
          animation: bounce 2s ease-in-out infinite;
        }

        .title-gradient {
          background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .mood-emoji-display {
          font-size: 5rem;
          transition: all 0.3s ease;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
        }

        .confirmation-toast {
          animation: slideDown 0.5s ease-out;
          box-shadow: 0 10px 40px rgba(16, 185, 129, 0.3);
        }

        .floating-bg-circle {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
          pointer-events: none;
        }

        .section-card {
          transition: all 0.3s ease;
        }

        .section-card:hover {
          background: linear-gradient(to bottom right, #ffffff, #fafafa);
        }

        @media (max-width: 768px) {
          .mood-emoji-display {
            font-size: 3.5rem;
          }
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #fce7f3 100%)',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating Background Circles */}
        <div className="floating-bg-circle" style={{
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, #9333ea, transparent)'
        }} />
        <div className="floating-bg-circle" style={{
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, #ec4899, transparent)',
          animationDelay: '2s'
        }} />
        <div className="floating-bg-circle" style={{
          top: '50%',
          left: '50%',
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, #14b8a6, transparent)',
          animationDelay: '4s'
        }} />

        {/* Success Toast */}
        {showSaveConfirmation && (
          <div className="confirmation-toast" style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'linear-gradient(135deg, #10b981, #14b8a6)',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '1rem',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>✅</span>
            Check-in saved successfully!
          </div>
        )}

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Header */}
          <div style={{
            textAlign: 'center',
            marginBottom: '40px'
          }} className="fade-in">
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              color: '#1f2937',
              marginBottom: '15px'
            }}>
              Mood Check-In <span className="emoji-float">🌟</span>
            </h2>
            <p style={{
              fontSize: '1.2rem',
              color: '#6b7280'
            }}>
              Take a moment to reflect on your emotional state
            </p>
          </div>

          {/* Main Card */}
          <div className="mood-card fade-in" style={{
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
            padding: '48px',
            marginBottom: '40px'
          }}>
            <div style={{ marginBottom: '40px', textAlign: 'center' }}>
              <div className="mood-emoji-display" style={{
                marginBottom: '20px',
                transition: 'all 0.3s ease'
              }}>
                {getMoodEmoji(localMood)}
              </div>
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '10px'
              }} className="title-gradient">
                How are you feeling today?
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Mood Slider */}
              <div className="slide-in section-card" style={{
                background: 'linear-gradient(135deg, #faf5ff 0%, #fce7f3 100%)',
                padding: '32px',
                borderRadius: '16px',
                border: '2px solid rgba(147, 51, 234, 0.1)'
              }}>
                <label style={{
                  display: 'block',
                  color: '#1f2937',
                  fontWeight: '700',
                  fontSize: '1.25rem',
                  marginBottom: '24px',
                  textAlign: 'center'
                }}>
                  Overall Mood Rating
                </label>

                <input
                  type="range"
                  min="1"
                  max="10"
                  value={localMood}
                  onChange={(e) => setLocalMood(parseInt(e.target.value))}
                  className="mood-slider"
                  style={{
                    width: '100%',
                    background: `linear-gradient(to right, 
                      #ef4444 0%, 
                      ${getMoodColor(localMood)} ${(localMood - 1) * 11.11}%, 
                      #e5e7eb ${(localMood - 1) * 11.11}%, 
                      #e5e7eb 100%)`
                  }}
                />

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '16px'
                }}>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>😢 Very Low</span>
                  <div style={{
                    background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                    color: 'white',
                    padding: '8px 24px',
                    borderRadius: '20px',
                    fontWeight: '800',
                    fontSize: '1.5rem',
                    boxShadow: '0 4px 12px rgba(147, 51, 234, 0.3)'
                  }}>
                    {localMood}
                  </div>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>😊 Excellent</span>
                </div>
              </div>

              {/* Sleep & Energy Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px'
              }}>
                {/* Sleep Quality */}
                <div className="gradient-border section-card" style={{
                  border: '2px solid #e5e7eb',
                  borderRadius: '16px',
                  padding: '32px'
                }}>
                  <p style={{
                    fontWeight: '700',
                    fontSize: '1.125rem',
                    color: '#1f2937',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span className="emoji-float">🌙</span> Sleep Quality
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {["Excellent", "Good", "Fair", "Poor"].map((option) => (
                      <label
                        key={option}
                        className="radio-option"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                          padding: '12px',
                          borderRadius: '8px'
                        }}
                      >
                        <input
                          type="radio"
                          name="sleep"
                          value={option}
                          checked={sleepQuality === option}
                          onChange={(e) => setSleepQuality(e.target.value)}
                          style={{
                            marginRight: '12px',
                            width: '18px',
                            height: '18px'
                          }}
                        />
                        <span style={{
                          color: sleepQuality === option ? '#9333ea' : '#4b5563',
                          fontWeight: sleepQuality === option ? '600' : '400',
                          fontSize: '1rem'
                        }}>
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Energy Level */}
                <div className="gradient-border section-card" style={{
                  border: '2px solid #e5e7eb',
                  borderRadius: '16px',
                  padding: '32px'
                }}>
                  <p style={{
                    fontWeight: '700',
                    fontSize: '1.125rem',
                    color: '#1f2937',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span className="emoji-float">⚡</span> Energy Level
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {["High", "Moderate", "Low", "Very Low"].map((option) => (
                      <label
                        key={option}
                        className="radio-option"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                          padding: '12px',
                          borderRadius: '8px'
                        }}
                      >
                        <input
                          type="radio"
                          name="energy"
                          value={option}
                          checked={energyLevel === option}
                          onChange={(e) => setEnergyLevel(e.target.value)}
                          style={{
                            marginRight: '12px',
                            width: '18px',
                            height: '18px'
                          }}
                        />
                        <span style={{
                          color: energyLevel === option ? '#9333ea' : '#4b5563',
                          fontWeight: energyLevel === option ? '600' : '400',
                          fontSize: '1rem'
                        }}>
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Insight Box */}
              <div
                className="insight-box"
                style={{
                  padding: '32px',
                  borderRadius: '16px',
                  background: localMood >= 7
                    ? 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)'
                    : localMood >= 4
                    ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
                    : 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                  border: `2px solid ${
                    localMood >= 7 ? '#86efac' : localMood >= 4 ? '#fcd34d' : '#fca5a5'
                  }`
                }}
              >
                <h4 style={{
                  fontWeight: '700',
                  fontSize: '1.25rem',
                  color: '#1f2937',
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  💡 Your Wellness Insight
                </h4>

                <p style={{
                  color: '#374151',
                  fontSize: '1rem',
                  lineHeight: '1.6'
                }}>
                  {localMood >= 7
                    ? "You're doing wonderfully! Keep up the positive habits and remember to maintain your self-care routine. Share your success strategies with others!"
                    : localMood >= 4
                    ? "Things could be better. Consider reaching out to our community or chatting with the AI support. Small steps can make a big difference. You've got this!"
                    : "We're here for you. Please consider talking to a professional through our consultation page. You don't have to face this alone. Reaching out is a sign of strength."}
                </p>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                className="save-button"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
                  color: 'white',
                  padding: '20px',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '1.125rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(147, 51, 234, 0.3)'
                }}
              >
                Save My Check-In ✨
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReliefPage;