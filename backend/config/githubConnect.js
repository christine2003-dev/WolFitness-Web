import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

// GitHub Info
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const GITHUB_REPO = process.env.GITHUB_REPO;

const githubConnect = async () => {
  try {
    if (!GITHUB_TOKEN || !GITHUB_USERNAME || !GITHUB_REPO) {
      console.log('GitHub connection skipped: missing GitHub environment variables');
      return;
    }

    const response = await axios.get(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${GITHUB_REPO}`,
      {
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );
    
    if (response.status === 200) {
      console.log('GitHub repository connected successfully:', response.data.full_name);
    }
  } catch (error) {
    console.error('Error connecting to GitHub:', error.message);
  }
};

// Call the function to check connection
githubConnect();
