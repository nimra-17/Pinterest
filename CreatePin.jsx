import React, { useState } from 'react';
import axios from 'axios';

const CreatePin = ({ setView }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title || !imageUrl) {
      setError('Title and Image URL are required!');
      setLoading(false);
      return;
    }

    try {
      // Sends data to our Node.js route (protected via JWT auth middleware)
      await axios.post('http://localhost:5000/api/posts', {
        title,
        description,
        imageUrl
      });
      
      // Redirect user back to home feed instantly upon successful creation
      setView('feed');
    } catch (err) {
      setError(err.response?.data?.message || 'Please log in first to upload your own pins!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-lg max-w-4xl w-full p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 border border-gray-100">
        
        {/* Left Side: Live Image Preview Screen */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50 p-4 min-h-[300px] md:min-h-[450px] overflow-hidden group relative">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Preview" 
              className="w-full h-full object-cover rounded-2xl max-h-[420px]"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?auto=format&fit=crop&w=500&q=80'; }}
            />
          ) : (
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xl mx-auto mb-2">📸</div>
              <p className="text-gray-500 font-medium text-sm">Image Preview Panel</p>
              <p className="text-gray-400 text-xs mt-1">Provide a valid image web URL on the right to see it pop up here</p>
            </div>
          )}
        </div>

        {/* Right Side: Form Content Inputs */}
        <div className="flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Create a Pin</h2>
              <p className="text-gray-400 text-xs mt-0.5">Share your inspiration with the network</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-xl">
                {error}
              </div>
            )}

            <input
              type="text"
              placeholder="Add your title (e.g., Tokyo Coffee Shop Aesthetic)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-semibold border-b-2 border-gray-200 focus:border-red-500 outline-none pb-2 transition-colors"
              required
            />

            <textarea
              placeholder="Tell everyone what your Pin is about (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="text-sm text-gray-600 border-b-2 border-gray-100 focus:border-red-500 outline-none pb-2 resize-none h-20 transition-colors"
            />

            <input
              type="url"
              placeholder="Paste image URL (Unsplash links work great!)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="text-sm border-b-2 border-gray-200 focus:border-red-500 outline-none pb-2 transition-colors"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white font-semibold py-3 rounded-full hover:bg-red-700 transition-colors mt-4 disabled:bg-gray-300"
            >
              {loading ? 'Publishing Idea...' : 'Publish Pin'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default CreatePin;