import React, { useState } from "react";
import "./AIRecommendation.css";

const AIRecommendation = () => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(
        "https://aiendurance.com/authorize?response_type=code&client_id=<client_id>&redirect_uri=<redirect_uri>",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Add this only if you get an API token from Hugging Face:
            // "Authorization": "Bearer YOUR_HF_API_TOKEN",
          },
          body: JSON.stringify({
            inputs: `Give gym outfit advice: ${input}`,
          }),
        }
      );

      const data = await res.json();

      const generatedText =
        Array.isArray(data) && data[0]?.generated_text
          ? data[0].generated_text
          : "Sorry, I couldn't come up with anything.";

      setResponse(generatedText);
    } catch (err) {
      console.error("Error:", err);
      setResponse("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-recommendation">
      <h2>Ask for Gym Outfit Advice</h2>
      <textarea
        placeholder="e.g. I do heavy lifting and want a supportive gym outfit"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Generating..." : "Get Recommendation"}
      </button>
      {response && <div className="response">{response}</div>}
    </div>
  );
};

export default AIRecommendation;
