// components/Header.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAddPage = location.pathname === '/add';

  return (
    <motion.header
      className="custom-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 60, duration: 0.6 }}
    >
      <div className="header-left">
        <h1 className="site-title">💼 Job Portal</h1>
      </div>
      <div className="header-right">
        <motion.button
          className="add-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(isAddPage ? '/' : '/add')}
        >
          {isAddPage ? '🏠 Home' : '➕ Add Job'}
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
