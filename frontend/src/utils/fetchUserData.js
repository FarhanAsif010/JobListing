// src/utils/fetchUserData.js

import { getDatabase, ref, get } from 'firebase/database';

/**
 * Fetch user data from Firebase Realtime Database using UID
 * @param {string} uid - User ID
 * @returns {Promise<Object|null>} - User data object or null if not found
 */
const fetchUserData = async (uid) => {
  try {
    const db = getDatabase();
    const userRef = ref(db, `users/${uid}`);
    const snapshot = await get(userRef);

    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      console.warn('No user data found for UID:', uid);
      return null;
    }
  } catch (error) {
    console.error('Error fetching user data:', error);
    return null;
  }
};

export default fetchUserData;
