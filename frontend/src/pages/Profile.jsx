// src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { ref, onValue, remove } from 'firebase/database';
import { database } from '../firebase/firebaseConfig';
import Header from '../components/Header';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);

  const userUID = localStorage.getItem('userUID');

  useEffect(() => {
    if (!userUID) return;

    const userRef = ref(database, 'users/' + userUID);
    const unsubscribe = onValue(userRef, (snapshot) => {
      const data = snapshot.val();
      setUserData(data);
      if (data && data.bookmarks) {
        const jobsArray = Object.entries(data.bookmarks).map(([id, job]) => ({
          id,
          ...job,
        }));
        setSavedJobs(jobsArray);
      } else {
        setSavedJobs([]);
      }
    });

    return () => unsubscribe();
  }, [userUID]);

  const handleUnsave = async (jobId) => {
    const jobRef = ref(database, `users/${userUID}/bookmarks/${jobId}`);
    await remove(jobRef);
  };

  return (
    <div style={{ padding: '40px' }}>
      <Header />
      <h2 style={{ marginTop: '20px' }}>👤 Profile Info</h2>
      {userData ? (
        <div>
          <p>
            <strong>Name:</strong> {userData.firstName} {userData.lastName}
          </p>
          <p>
            <strong>Email:</strong> {userData.email}
          </p>
        </div>
      ) : (
        <p>Loading user data...</p>
      )}

      <h3 style={{ marginTop: '30px' }}>🔖 Saved Jobs</h3>
      {savedJobs.length > 0 ? (
        savedJobs.map((job) => (
          <div
            key={job.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '15px',
              margin: '10px 0',
              background: '#f9f9f9',
            }}
          >
            <h4>{job.position}</h4>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <a href={job.link} target="_blank" rel="noopener noreferrer">
              View Job ↗
            </a>
            <br />
            <button
              onClick={() => handleUnsave(job.id)}
              style={{
                marginTop: '10px',
                backgroundColor: '#ff4d4d',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              ❌
            </button>
          </div>
        ))
      ) : (
        <p>No saved jobs.</p>
      )}
    </div>
  );
};

export default Profile;
