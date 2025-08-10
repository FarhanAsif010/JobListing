// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobListing from './pages/JobListing';
import AddJobForm from './pages/AddJobForm';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
// Inside your <Routes>

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<JobListing />} />
        <Route path="/add" element={<AddJobForm />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
};

export default App;
