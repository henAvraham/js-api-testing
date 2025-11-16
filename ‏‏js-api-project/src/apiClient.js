const axios = require("axios");

/**
 * Simple API client that fetches posts from JSONPlaceholder.
 */
async function getPostById(id) {
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  return response.data;
}

module.exports = {
  getPostById,
};
