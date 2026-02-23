import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart, Home, MessageCircle, Users, Stethoscope, BookOpen, LogOut, Menu, X, Activity } from 'lucide-react';
import './MainLayout.css';

const MainLayout = ({ user, onLogout, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/mood', label: 'Mood Check', icon: Activity },
    { path: '/community', label: 'Community', icon: MessageCircle },
    { path: '/doctors', label: 'Psychiatrists', icon: Stethoscope },
    { path: '/resources', label: 'Resources', icon: BookOpen }
  ];

  const NavButton = ({ item }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;

    return (
      <button
        onClick={() => {
          navigate(item.path);
          setMobileMenuOpen(false);
        }}
        className="nav-btn"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 18px',
          borderRadius: '12px',
          transition: 'all 0.3s ease',
          background: isActive 
            ? 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)' 
            : 'transparent',
          color: isActive ? 'white' : '#6b7280',
          border: 'none',
          cursor: 'pointer',
          width: '100%',
          fontSize: '0.95rem',
          fontWeight: '600',
          boxShadow: isActive ? '0 4px 15px rgba(20, 184, 166, 0.3)' : 'none'
        }}
      >
        <Icon style={{ width: '20px', height: '20px' }} />
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 30%, #e0f2fe 70%, #dbeafe 100%)',
      display: 'flex',
      position: 'relative'
    }}>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 30
          }}
        />
      )}

      {/* Sidebar */}
      <div 
        className={mobileMenuOpen ? 'mobile-sidebar sidebar' : 'sidebar'}
        style={{
          width: '280px',
          background: 'white',
          height: '100vh',
          boxShadow: '4px 0 20px rgba(0, 0, 0, 0.08)',
          position: mobileMenuOpen ? 'fixed' : 'relative',
          zIndex: mobileMenuOpen ? 40 : 10,
          display: window.innerWidth <= 768 ? (mobileMenuOpen ? 'block' : 'none') : 'block',
          overflowY: 'auto'
        }}
      >
        <div style={{ padding: '30px' }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '35px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="logo-container" style={{
                width: '45px',
                height: '45px',
                background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(20, 184, 166, 0.3)'
              }}>
                <Heart style={{ width: '24px', height: '24px', color: 'white' }} fill="white" />
              </div>
              <h1 style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Care Circle
              </h1>
            </div>
            {mobileMenuOpen && (
              <button 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#6b7280',
                  padding: '5px'
                }}
              >
                <X style={{ width: '24px', height: '24px' }} />
              </button>
            )}
          </div>
          
          {/* User Card */}
          <div className="user-card" style={{
            marginBottom: '30px',
            padding: '20px',
            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            borderRadius: '15px',
            border: '2px solid #6ee7b7'
          }}>
            <p style={{
              fontSize: '0.85rem',
              color: '#065f46',
              marginBottom: '6px',
              fontWeight: '600'
            }}>
              Welcome back,
            </p>
            <p style={{
              fontWeight: '800',
              color: '#047857',
              fontSize: '1.3rem'
            }}>
              {user.name} 👋
            </p>
            <div style={{
              marginTop: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#10b981',
                borderRadius: '50%'
              }} className="logo-container" />
              <span style={{
                fontSize: '0.8rem',
                color: '#047857',
                fontWeight: '600'
              }}>
                Active now
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {navItems.map((item) => (
              <NavButton key={item.path} item={item} />
            ))}
          </nav>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="logout-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 18px',
              marginTop: '35px',
              color: '#dc2626',
              background: 'transparent',
              border: '2px solid #fecaca',
              borderRadius: '12px',
              width: '100%',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '600'
            }}
          >
            <LogOut style={{ width: '20px', height: '20px' }} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Mobile Header */}
        <div className="mobile-header" style={{
          display: 'none',
          padding: '20px',
          background: 'white',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 20
        }}>
          <button 
            onClick={() => setMobileMenuOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#14b8a6',
              padding: '5px'
            }}
          >
            <Menu style={{ width: '28px', height: '28px' }} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart style={{ width: '28px', height: '28px', color: '#14b8a6' }} fill="#14b8a6" />
            <span style={{
              fontSize: '1.2rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #14b8a6 0%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Care Circle
            </span>
          </div>
          <div style={{ width: '28px' }} />
        </div>

        {/* Page Content */}
        <div style={{ padding: '40px 30px' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;