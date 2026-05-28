import React, { useState, useEffect } from 'react';
import axios from 'axios';

function OutfitGenerator() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await axios.get('https://api.quotable.io/random');
        setQuote(response.data.content);
        setAuthor(response.data.author);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching quote:", error);
        setError("Failed to fetch a quote.");
        setLoading(false);
      }
    };

    fetchQuote();
  }, []); // Empty dependency array ensures this runs only once after the initial render

  return (
    <div>
      <h2>Get an Inspirational Quote</h2>
      {loading ? (
        <p>Loading quote...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div>
          <blockquote>
            "{quote}"
          </blockquote>
          <p>- {author}</p>
        </div>
      )}
    </div>
  );
}

export default OutfitGenerator;