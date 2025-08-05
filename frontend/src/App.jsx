// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobListing from './pages/JobListing';
import AddJobForm from './pages/AddJobForm';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<JobListing />} />
        <Route path="/add" element={<AddJobForm />} />
      </Routes>
    </Router>
  );
};

export default App;
