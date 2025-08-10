/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { auth } from '../firebase/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Header from '../components/Header';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // ✅ Import navigate

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // ✅ Create navigate instance

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // ✅ Store UID and user info in localStorage
      localStorage.setItem('userUID', user.uid);
      localStorage.setItem('user', JSON.stringify({ email: user.email }));

      alert('✅ Logged in as: ' + user.email);

      // ✅ Redirect to profile
      navigate('/profile');
    } catch (error) {
      alert('❌ Error: ' + error.message);
    }
  };

  return (
    <>
      <Header />

      <motion.form
        onSubmit={handleLogin}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          maxWidth: '400px',
          margin: '40px auto',
          padding: '30px',
          borderRadius: '10px',
          background: '#f9f9f9',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <h2 style={{ textAlign: 'center', color: '#2a2a72' }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
          }}
        />

        <button
          type="submit"
          style={{
            padding: '10px',
            borderRadius: '6px',
            backgroundColor: '#2a2a72',
            color: 'white',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
      </motion.form>
    </>
  );
};

export default Login;
