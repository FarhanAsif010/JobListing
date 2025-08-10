/* eslint-disable no-unused-vars */
// components/Header.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getAuth, signOut } from 'firebase/auth';
import '../styles/Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showDropdown, setShowDropdown] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    localStorage.removeItem('user');
    localStorage.removeItem('userUID');
    navigate('/login');
  };

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/profile';

  return (
    <motion.header
      className="custom-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 60, duration: 0.6 }}
    >
      <div className="header-left">
        <h1
          className="site-title"
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          💼 Job Portal
        </h1>
      </div>

      <div
        className="header-right"
        style={{ display: 'flex', alignItems: 'center' }}
      >
        {/* Show Login / Signup only if not logged in and not on profile */}
        {!user && !isAuthPage && (
          <motion.button
            className="add-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (location.pathname === '/login') navigate('/register');
              else navigate('/login');
            }}
          >
            {location.pathname === '/login' ? 'Sign Up' : 'Login'}
          </motion.button>
        )}
        {user && (
          <div className="profile-wrapper">
            <div
              className="profile-icon"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              👤 {user.email?.split('@')[0]}
            </div>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  className="profile-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="dropdown-email">{user.email}</p>
                  <button onClick={() => navigate('/profile')}>
                    View Profile
                  </button>
                  <button onClick={handleLogout}>Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
