import React, { useState } from 'react';
import { Client } from "@gradio/client";

function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [imageResult, setImageResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateImage = async () => {
    setLoading(true);
    setError(''); // Clear any previous errors
    setImageResult(null); // Clear any previous image

    try {
      const client = await Client.connect("black-forest-labs/FLUX.1-dev");
      const result = await client.predict("/infer", {
        prompt: prompt,
        seed: 0, // You can make this dynamic later
        randomize_seed: true, // You can make this configurable
        width: 256, // You can make this configurable
        height: 256, // You can make this configurable
        guidance_scale: 1, // You can make this configurable
        num_inference_steps: 1, // You can make this configurable
      });

      // Assuming the image is the first element in the returned data array
      if (result && result.data && result.data.length > 0 && typeof result.data[0] === 'string') {
        setImageResult(result.data[0]);
      } else {
        setError('Failed to receive image data.');
      }
    } catch (err) {
      console.error("Error generating image:", err);
      setError('An error occurred while generating the image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>AI Image Generation</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt"
      />
      <button onClick={generateImage} disabled={loading || !prompt.trim()}>
        {loading ? 'Generating...' : 'Generate Image'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {loading && <p>Generating image...</p>}

      {imageResult && (
        <div>
          <h2>Generated Image:</h2>
          <img src={`data:image/png;base64,${imageResult}`} alt="Generated" style={{ maxWidth: '512px', maxHeight: '512px' }} />
        </div>
      )}
    </div>
  );
}

export default ImageGenerator;