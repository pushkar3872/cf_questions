const axios = require('axios');

/**
 * Fetches all submissions for a given Codeforces handle.
 * @param {string} handle 
 * @returns {Promise<Array>} List of submissions
 */
const getUserSubmissions = async (handle) => {
  try {
    const response = await axios.get(`https://codeforces.com/api/user.status?handle=${handle}`);
    if (response.data.status !== 'OK') {
      throw new Error(response.data.comment || 'Failed to fetch submissions');
    }
    return response.data.result;
  } catch (error) {
    console.error('Error fetching CF submissions:', error.message);
    throw error;
  }
};

module.exports = { getUserSubmissions };
