import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navLinks = [
    { path: '/', label: 'Home', icon: 'fa-home' },
    { path: '/features', label: 'Features', icon: 'fa-star' },
    { path: '/editing', label: 'Editing', icon: 'fa-cut' },
    { path: '/projects', label: 'Projects', icon: 'fa-project-diagram' },
    { path: '/contact', label: 'Contact Us', icon: 'fa-envelope' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    closeMobileMenu();
    setDropdownOpen(false);
  }, [location.pathname]);

  const featuresCategories = [
    {
      title: 'Basic Tools',
      items: [
        { label: 'Cut, Trim, Split, Merge', path: '/features/basic/cutting' },
        { label: 'Crop & Resize', path: '/features/basic/crop-resize' },
        { label: 'Rotate & Flip', path: '/features/basic/rotate-flip' }
      ]
    },
    {
      title: 'Visual Effects',
      items: [
        { label: 'Filters & Presets', path: '/features/visual/filters' },
        { label: 'Transitions', path: '/features/visual/transitions' },
        { label: 'Color Correction', path: '/features/visual/color-correction' },
        { label: 'Chroma Key', path: '/features/visual/chroma-key' },
        { label: 'Motion Effects', path: '/features/visual/motion' }
      ]
    },
    {
      title: 'Text/Titles/Subtitles',
      items: [
        { label: 'Text Overlays', path: '/features/text/overlays' },
        { label: 'Animated Titles', path: '/features/text/animated-titles' },
        { label: 'Subtitles', path: '/features/text/subtitles' }
      ]
    },
    {
      title: 'Audio Editing Tools',
      items: [
        { label: 'Add Music/Voiceover/Effects', path: '/features/audio/add-music' },
        { label: 'Noise Removal', path: '/features/audio/noise-removal' },
        { label: 'Audio Sync/Lip Sync', path: '/features/audio/sync' },
        { label : 'Audio Ducking', path:'/features/audio/ducking'}
      ]
    }
  ];
  
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  
  
  return (
    <nav className={`navbar ${theme}-theme`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/">
            <img src="/assets/images/logo.png" alt="VideoPyros Logo" className="navbar-logo-image" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle Menu">
          <i className={`fa ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>

        {/* Navigation Links */}
        <div className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        {navLinks.map((link) => {
  if (link.label === 'Features') {
    return (
      <div
        key={link.path}
        className="nav-link features-dropdown-wrapper"
        onMouseEnter={() => setFeaturesDropdownOpen(true)}
        onMouseLeave={() => setFeaturesDropdownOpen(false)}
      >
        <Link to={link.path} className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}>
          <i className={`fa ${link.icon}`}></i>
          <span>{link.label}</span>
        </Link>
        {featuresDropdownOpen && (
          <div className="features-dropdown">
            {featuresCategories.map((category, i) => (
              <div key={i} className="features-category">
                <h4 className="category-title">{category.title}</h4>
                <ul>
                  {category.items.map((item, j) => (
                    <li key={j}>
                      <Link to={item.path} className="feature-link" onClick={closeMobileMenu}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      key={link.path}
      to={link.path}
      className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
      onClick={closeMobileMenu}
    >
      <i className={`fa ${link.icon}`}></i>
      <span>{link.label}</span>
    </Link>
  );
})}

        </div>

        {/* Search */}
        <div className="navbar-search">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              <i className="fa fa-search"></i>
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          

          {/* Profile or Login */}
          {isAuthenticated ? (
            <div className="user-profile-dropdown">
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="profile-btn" aria-label="Profile Menu">
                <img
                  src={user?.avatar || '/assets/icons/default-avatar.png'}
                  alt="User Avatar"
                  className="profile-avatar"
                />
              </button>
              {dropdownOpen && (
                <div className="profile-dropdown">
                  <Link to="/profile" onClick={() => setDropdownOpen(false)}><i className="fa fa-user"></i> My Profile</Link>
                  <Link to="/settings" onClick={() => setDropdownOpen(false)}><i className="fa fa-cog"></i> Settings</Link>
                  <button onClick={logout} className="logout-btn"><i className="fa fa-sign-out-alt"></i> Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className='login-btn-container'>
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/signup" className="login-btn">Sign Up</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
