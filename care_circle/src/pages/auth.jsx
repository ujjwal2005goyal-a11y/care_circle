import React, { useState, useEffect } from 'react';
import { Heart, Users, Shield, Sparkles, Mail, Lock } from 'lucide-react';

export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showOTPScreen, setShowOTPScreen] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Timer for OTP resend
  useEffect(() => {
    let interval;
    if (showOTPScreen && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [showOTPScreen, timer]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleOTPChange = (index, value) => {
    if (value.length > 1) return;
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleOTPKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const sendOTP = async (email) => {
    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message);
      }
      return true;
    } catch (error) {
      throw error;
    }
  };

 // old:
// const verifyOTP = async (email, otpCode) => { ... }

// new:
const verifyOTP = async (email, otpCode, name, password) => {
  try {
    const response = await fetch('/api/auth/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: otpCode, name, password })
    });
    const data = await response.json();
    if (!data.success) {
      throw new Error(data.message || 'OTP verification failed');
    }
    return data; // return whole response so caller can access token/user
  } catch (error) {
    throw error;
  }
};


  const handleSubmit = async () => {
    setError('');
    
    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields');
        return;
      }
      
      setIsLoading(true);
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();
        
        if (!data.success) {
          throw new Error(data.message);
        }

        localStorage.setItem('token', data.token);
        onLogin({
          id: data.user.id,
          name: data.user.name,
          email: data.user.email
        });
      } catch (error) {
        setError(error.message || 'Login failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      // Registration flow with OTP
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match!');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }
      
      setIsLoading(true);
      try {
        // Send OTP to email
        await sendOTP(formData.email);
        setShowOTPScreen(true);
        setTimer(60);
        setCanResend(false);
      } catch (error) {
        setError(error.message || 'Failed to send OTP. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // old:
// const verifyOTP = async (email, otpCode) => { ... }

// new:
const handleVerifyOTP = async () => {
  const otpCode = otp.join('');

  if (otpCode.length !== 4) {
    setError('Please enter complete OTP');
    return;
  }

  // Basic frontend check: ensure name/password are present
  if (!formData.name || !formData.password) {
    setError('Name and password are required to complete registration');
    return;
  }

  setIsLoading(true);
  try {
    // verify OTP AND create user on backend (backend returns token & user)
    const data = await verifyOTP(formData.email, otpCode, formData.name, formData.password);

    // backend returns token & user in your implementation
    if (data.token && data.user) {
      localStorage.setItem('token', data.token);
      onLogin({
        id: data.user.id || data.user._id,
        name: data.user.name,
        email: data.user.email
      });
    } else {
      // Defensive: if backend returns different shape, inspect it
      console.warn('verify-otp response:', data);
      setError('Unexpected server response. Check console for details.');
    }
  } catch (err) {
    setError(err.message || 'Invalid OTP. Please try again.');
    setOtp(['', '', '', '']);
    // focus first OTP input
    const first = document.getElementById('otp-0');
    if (first) first.focus();
  } finally {
    setIsLoading(false);
  }
};




  const handleResendOTP = async () => {
    if (!canResend) return;
    
    setIsLoading(true);
    try {
      await sendOTP(formData.email);
      setTimer(60);
      setCanResend(false);
      setOtp(['', '', '', '']);
      setError('');
      document.getElementById('otp-0').focus();
    } catch (error) {
      setError(error.message || 'Failed to resend OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackFromOTP = () => {
    setShowOTPScreen(false);
    setOtp(['', '', '', '']);
    setTimer(60);
    setCanResend(false);
    setError('');
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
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
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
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

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .auth-container {
          animation: fadeInUp 0.8s ease-out;
        }

        .left-panel {
          animation: slideInLeft 1s ease-out;
        }

        .right-panel {
          animation: slideInRight 1s ease-out;
        }

        .feature-card {
          transition: all 0.3s ease;
          animation: fadeInUp 1s ease-out;
        }

        .feature-card:hover {
          transform: translateX(10px);
          background-color: rgba(255, 255, 255, 0.3);
        }

        .logo-container {
          animation: pulse 2s infinite;
        }

        .floating-circle {
          animation: float 6s ease-in-out infinite;
        }

        .input-field {
          transition: all 0.3s ease;
        }

        .input-field:focus {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(20, 184, 166, 0.3);
        }

        .submit-btn {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.5s;
        }

        .submit-btn:hover::before {
          left: 100%;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(20, 184, 166, 0.4);
        }

        .toggle-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .toggle-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #14b8a6, #10b981);
          transition: width 0.3s ease;
        }

        .toggle-link:hover::after {
          width: 100%;
        }

        .gradient-text {
          background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-effect {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.1);
        }

        .otp-input {
          width: 60px;
          height: 60px;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: all 0.3s ease;
        }

        .otp-input:focus {
          border-color: #14b8a6;
          box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .otp-input {
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
          }
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 50%, #cffafe 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 10s ease-in-out infinite',
          animationDelay: '2s'
        }} />

        <div 
          className="auth-container"
          style={{
            width: '100%',
            maxWidth: '1200px',
            display: 'flex',
            flexDirection: 'row',
            background: 'white',
            borderRadius: '30px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1
          }}
        >
          {/* Left Side - Branding */}
          <div 
            className="left-panel"
            style={{
              width: '50%',
              background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 50%, #06b6d4 100%)',
              padding: '60px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: 'white',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Decorative circles */}
            <div className="floating-circle" style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '250px',
              height: '250px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              marginRight: '-125px',
              marginTop: '-125px'
            }} />
            <div className="floating-circle" style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '400px',
              height: '400px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              marginLeft: '-200px',
              marginBottom: '-200px',
              animationDelay: '3s'
            }} />
            
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '40px'
              }}>
                <div 
                  className="logo-container"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: 'white',
                    borderRadius: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <Heart style={{ width: '35px', height: '35px', color: '#14b8a6' }} fill="currentColor" />
                </div>
                <h1 style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)'
                }}>
                  Care Circle
                </h1>
              </div>
              
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '20px',
                lineHeight: '1.3'
              }}>
                Your Wellness Community Awaits
              </h2>
              <p style={{
                color: 'rgba(255, 255, 255, 0.95)',
                fontSize: '1.1rem',
                lineHeight: '1.7',
                marginBottom: '50px'
              }}>
                Connect with loved ones, share your wellness journey, and build a supportive care network that nurtures your mind, body, and soul.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                {[
                  { icon: Users, title: 'Build Your Circle', desc: 'Create meaningful connections with family and friends' },
                  { icon: Shield, title: 'Safe & Secure', desc: 'Your wellness data is protected and private' },
                  { icon: Sparkles, title: 'Holistic Wellness', desc: 'Track physical, mental, and emotional well-being' }
                ].map((feature, idx) => (
                  <div 
                    key={idx}
                    className="feature-card"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '18px',
                      padding: '15px',
                      borderRadius: '15px',
                      animationDelay: `${1.2 + idx * 0.2}s`
                    }}
                  >
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <feature.icon style={{ width: '28px', height: '28px' }} />
                    </div>
                    <div>
                      <h3 style={{
                        fontWeight: '700',
                        fontSize: '1.15rem',
                        marginBottom: '6px'
                      }}>
                        {feature.title}
                      </h3>
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: '0.95rem',
                        lineHeight: '1.5'
                      }}>
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div 
            className="right-panel"
            style={{
              width: '50%',
              padding: '60px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: 'linear-gradient(to bottom, #ffffff 0%, #f9fafb 100%)'
            }}
          >
            <div style={{ maxWidth: '450px', margin: '0 auto', width: '100%' }}>
              {!showOTPScreen ? (
                <>
                  <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 style={{
                      fontSize: '2.2rem',
                      fontWeight: '800',
                      color: '#1f2937',
                      marginBottom: '12px'
                    }}>
                      <span className="gradient-text">
                        {isLogin ? 'Welcome Back' : 'Join Care Circle'}
                      </span>
                    </h2>
                    <p style={{
                      color: '#6b7280',
                      fontSize: '1.05rem'
                    }}>
                      {isLogin ? 'Continue your wellness journey' : 'Start your wellness journey today'}
                    </p>
                  </div>

                  {error && (
                    <div style={{
                      padding: '12px 16px',
                      background: '#fee2e2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      color: '#dc2626',
                      fontSize: '0.9rem',
                      marginBottom: '20px',
                      textAlign: 'center'
                    }}>
                      {error}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                    {!isLogin && (
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#374151',
                          marginBottom: '10px'
                        }}>
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="input-field"
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            border: '2px solid #e5e7eb',
                            borderRadius: '12px',
                            fontSize: '1rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                          placeholder="Enter your full name"
                        />
                      </div>
                    )}

                    <div>
                      <label style={{
                        display: 'block',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        color: '#374151',
                        marginBottom: '10px'
                      }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          border: '2px solid #e5e7eb',
                          borderRadius: '12px',
                          fontSize: '1rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        color: '#374151',
                        marginBottom: '10px'
                      }}>
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="input-field"
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          border: '2px solid #e5e7eb',
                          borderRadius: '12px',
                          fontSize: '1rem',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                        placeholder="Enter your password"
                      />
                    </div>

                    {!isLogin && (
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#374151',
                          marginBottom: '10px'
                        }}>
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className="input-field"
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            border: '2px solid #e5e7eb',
                            borderRadius: '12px',
                            fontSize: '1rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                          placeholder="Confirm your password"
                        />
                      </div>
                    )}

                    {isLogin && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                          <input 
                            type="checkbox" 
                            style={{
                              width: '18px',
                              height: '18px',
                              accentColor: '#14b8a6',
                              cursor: 'pointer'
                            }}
                          />
                          <span style={{
                            marginLeft: '10px',
                            fontSize: '0.9rem',
                            color: '#6b7280'
                          }}>
                            Remember me
                          </span>
                        </label>
                        <button 
                          type="button"
                          style={{
                            fontSize: '0.9rem',
                            color: '#14b8a6',
                            fontWeight: '600',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'color 0.3s'
                          }}
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}

                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="submit-btn"
                      style={{
                        width: '100%',
                        background: isLoading 
                          ? '#9ca3af' 
                          : 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                        color: 'white',
                        padding: '16px',
                        borderRadius: '12px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        border: 'none',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        boxShadow: isLoading 
                          ? 'none' 
                          : '0 4px 15px rgba(20, 184, 166, 0.3)',
                        marginTop: '10px',
                        opacity: isLoading ? 0.7 : 1
                      }}
                    >
                      {isLoading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Continue with Email')}
                    </button>
                  </div>

                  <div style={{ marginTop: '35px', textAlign: 'center' }}>
                    <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
                      {isLogin ? "Don't have an account? " : "Already have an account? "}
                      <button
                        onClick={() => {
                          setIsLogin(!isLogin);
                          setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                          setError('');
                        }}
                        className="toggle-link"
                        style={{
                          color: '#14b8a6',
                          fontWeight: '700',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.95rem'
                        }}
                      >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                      </button>
                    </p>
                  </div>

                  {!isLogin && (
                    <p style={{
                      marginTop: '25px',
                      fontSize: '0.8rem',
                      textAlign: 'center',
                      color: '#9ca3af',
                      lineHeight: '1.5'
                    }}>
                      By signing up, you agree to our Terms of Service and Privacy Policy
                    </p>
                  )}
                </>
              ) : (
                <>
                  {/* OTP Verification Screen */}
                  <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                      animation: 'pulse 2s infinite'
                    }}>
                      <Mail style={{ width: '40px', height: '40px', color: 'white' }} />
                    </div>
                    <h2 style={{
                      fontSize: '2rem',
                      fontWeight: '800',
                      color: '#1f2937',
                      marginBottom: '12px'
                    }}>
                      <span className="gradient-text">Verify Your Email</span>
                    </h2>
                    <p style={{
                      color: '#6b7280',
                      fontSize: '1rem',
                      lineHeight: '1.6'
                    }}>
                      We've sent a 4-digit code to<br />
                      <strong style={{ color: '#14b8a6' }}>{formData.email}</strong>
                    </p>
                  </div>

                  {error && (
                    <div style={{
                      padding: '12px 16px',
                      background: '#fee2e2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      color: '#dc2626',
                      fontSize: '0.9rem',
                      marginBottom: '20px',
                      textAlign: 'center'
                    }}>
                      {error}
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '12px',
                    marginBottom: '30px'
                  }}>
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOTPChange(index, e.target.value)}
                        onKeyDown={(e) => handleOTPKeyDown(index, e)}
                        className="otp-input"
                        style={{
                          width: '60px',
                          height: '60px',
                          textAlign: 'center',
                          fontSize: '1.5rem',
                          fontWeight: '700',
                          border: '2px solid #e5e7eb',
                          borderRadius: '12px',
                          outline: 'none',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleVerifyOTP}
                    disabled={isLoading}
                    className="submit-btn"
                    style={{
                      width: '100%',
                      background: isLoading 
                        ? '#9ca3af' 
                        : 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                      color: 'white',
                      padding: '16px',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      border: 'none',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      boxShadow: isLoading 
                        ? 'none' 
                        : '0 4px 15px rgba(20, 184, 166, 0.3)',
                      marginBottom: '20px',
                      opacity: isLoading ? 0.7 : 1
                    }}
                  >
                    {isLoading ? 'Verifying...' : 'Verify OTP'}
                  </button>

                  <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    {!canResend ? (
                      <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                        Resend code in{' '}
                        <strong style={{ color: '#14b8a6' }}>
                          {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                        </strong>
                      </p>
                    ) : (
                      <button
                        onClick={handleResendOTP}
                        disabled={isLoading}
                        style={{
                          color: '#14b8a6',
                          fontWeight: '700',
                          background: 'none',
                          border: 'none',
                          cursor: isLoading ? 'not-allowed' : 'pointer',
                          fontSize: '0.95rem',
                          textDecoration: 'underline',
                          opacity: isLoading ? 0.5 : 1
                        }}
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  <button
                    onClick={handleBackFromOTP}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      color: '#6b7280',
                      padding: '12px',
                      borderRadius: '12px',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      border: '2px solid #e5e7eb',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    ← Back to Registration
                  </button>

                  <p style={{
                    marginTop: '25px',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    color: '#9ca3af',
                    lineHeight: '1.5'
                  }}>
                    Didn't receive the code? Check your spam folder or try resending
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}