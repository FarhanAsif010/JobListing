/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { ref, push } from 'firebase/database';
import { database } from '../firebase/firebaseConfig.js';
import Header from '../components/Header';
import { motion } from 'framer-motion';

const AddJobForm = () => {
  const [formData, setFormData] = useState({
    position: '',
    company: '',
    location: '',
    link: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.position || !formData.company || !formData.link) {
      alert('Please fill in at least position, company, and link.');
      return;
    }

    try {
      const jobsRef = ref(database, 'scrapedJobs');
      const newJob = {
        ...formData,
        posted: new Date().toLocaleString(),
      };

      await push(jobsRef, newJob);

      alert('Job added successfully!');
      setFormData({
        position: '',
        company: '',
        location: '',
        link: '',
      });
    } catch (error) {
      console.error('❌ Error adding job:', error);
      alert('Failed to add job.');
    }
  };

  return (
    <div>
      <Header />
      <motion.form
        onSubmit={handleSubmit}
        style={{
          margin: '40px auto',
          maxWidth: '500px',
          padding: '30px',
          background: '#f9f9f9',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 style={{ textAlign: 'center' }}>Add New Job</h2>

        <input
          type="text"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="Position"
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company"
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          style={inputStyle}
        />

        <input
          type="url"
          name="link"
          value={formData.link}
          onChange={handleChange}
          placeholder="Link to job"
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#27ae60',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            marginTop: '15px',
            transition: 'all 0.3s ease-in-out',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#1e8449')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#27ae60')}
        >
          Add Job
        </button>
      </motion.form>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  margin: '10px 0',
  fontSize: '1rem',
  borderRadius: '8px',
  border: '1px solid #ccc',
};

export default AddJobForm;
