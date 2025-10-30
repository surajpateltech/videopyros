import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme } = useContext(ThemeContext);

  const sidebarLinks = [
    { 
      path: '/', 
      label: 'Home', 
      icon: 'fa-home',
      requiredAuth: false 
    },
    { 
      path: '/features', 
      label: 'Features', 
      icon: 'fa-star',
      requiredAuth: false 
    },
    { 
      path: '/editing', 
      label: 'Video Editing', 
      icon: 'fa-cut',
      requiredAuth: true 
    },
    { 
      path: '/projects', 
      label: 'My Projects', 
      icon: 'fa-project-diagram',
      requiredAuth: true 
    },
    { 
      path: '/contact', 
      label: 'Contact Us', 
      icon: 'fa-envelope',
      requiredAuth: false 
    }
  ];

  const filteredLinks = sidebarLinks.filter(
    link => !link.requiredAuth || (link.requiredAuth && isAuthenticated)
  );

  return (
    <div className={`sidebar ${theme}-theme ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <img 
          src="/assets/images/logo.png" 
          alt="VideoPyros Logo" 
          className="sidebar-logo"
        />
        <button 
          className="sidebar-close-btn" 
          onClick={onClose}
        >
          <i className="fa fa-times"></i>
        </button>
      </div>

      <nav className="sidebar-nav">
        {filteredLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
            onClick={onClose}
          >
            <i className={`fa ${link.icon}`}></i>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      {isAuthenticated ? (
        <div className="sidebar-user-section">
          <div className="sidebar-user-profile">
            <img 
              src={user?.avatar || '/assets/icons/default-avatar.png'} 
              alt="User Profile" 
              className="sidebar-user-avatar"
            />
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{user?.name || 'User'}</span>
              <span className="sidebar-user-email">{user?.email}</span>
            </div>
          </div>
          
          <div className="sidebar-user-actions">
            <Link 
              to="/profile" 
              className="sidebar-action-btn"
            >
              <i className="fa fa-user"></i> Profile
            </Link>
            <Link 
              to="/settings" 
              className="sidebar-action-btn"
            >
              <i className="fa fa-cog"></i> Settings
            </Link>
            <button 
              onClick={logout} 
              className="sidebar-logout-btn"
            >
              <i className="fa fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
      ) : (
        <div className="sidebar-login-section">
          <Link 
            to="/login" 
            className="sidebar-login-btn"
          >
            Login / Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default Sidebar;