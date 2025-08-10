import React, { useEffect, useState } from 'react';
import { ref, onValue, set } from 'firebase/database';
import { database } from '../firebase/firebaseConfig.js';
import Header from './Header';
import { motion } from 'framer-motion';
import '../styles/JobList.css';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const userUID = localStorage.getItem('userUID');

  useEffect(() => {
    const jobsRef = ref(database, 'scrapedJobs');
    const unsubscribe = onValue(jobsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const jobArray = Object.entries(data).map(([id, job]) => ({
          id,
          ...job,
        }));
        setJobs(jobArray.reverse());
      } else {
        setJobs([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Save job to user's bookmarks
  const handleSaveJob = async (job) => {
    if (!userUID) {
      alert('❌ Please log in to save jobs.');
      return;
    }

    try {
      await set(ref(database, `users/${userUID}/bookmarks/${job.id}`), job);
      alert('✅ Job saved successfully!');
    } catch (error) {
      console.error('Error saving job:', error);
      alert('❌ Failed to save job.');
    }
  };

  return (
    <div className="job-list-container">
      <Header />
      {jobs.length > 0 ? (
        jobs.map((job, index) => (
          <motion.div
            key={job.id}
            className="job-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 className="job-title">
              <a
                href={job.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {job.position || 'No Title'}
              </a>
            </h3>
            <p className="job-company">{job.company || 'Unknown Company'}</p>
            <p className="job-location">{job.location || 'Remote / N/A'}</p>
            <p className="job-posted">{job.posted || 'Just now'}</p>

            <button className="save-button" onClick={() => handleSaveJob(job)}>
              💾
            </button>
          </motion.div>
        ))
      ) : (
        <p className="no-jobs">No jobs available</p>
      )}
    </div>
  );
};

export default JobList;
