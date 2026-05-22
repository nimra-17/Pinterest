import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Download } from 'lucide-react';

const Feed = ({ searchQuery }) => {
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback high-quality placeholder images if database is empty initially
  const samplePins = [
    { _id: '1', title: 'Minimalist Architecture', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80', user: { name: 'Alex' } },
    { _id: '2', title: 'Cozy Living Room Design', imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80', user: { name: 'Sarah' } },
    { _id: '3', title: 'Cyberpunk Aesthetic Neon', imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80', user: { name: 'NeonGuy' } },
    { _id: '4', title: 'Matcha Latte Art Recipes', imageUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=500&q=80', user: { name: 'CafeEats' } },
    { _id: '5', title: 'Mountain Cabin Workspace', imageUrl: 'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=500&q=80', user: { name: 'Explorer' } },
    { _id: '6', title: 'Tokyo Night Streets Walk', imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=500&q=80', user: { name: 'Traveler' } }
  ];

  useEffect(() => {
    const fetchPins = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        // If your database has data, use it; otherwise use the pretty layout samples
        setPins(res.data.length > 0 ? res.data : samplePins);
      } catch (err) {
        console.log("Backend offline, loading fallback visual pins.");
        setPins(samplePins);
      } finally {
        setLoading(false);
      }
    };
    fetchPins();
  }, []);

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/posts/${id}/save`);
      alert("Pin status updated successfully!");
    } catch (err) {
      alert("Please log in first to save pins!");
    }
  };

  // Dynamic filter for search bar inputs
  const filteredPins = pins.filter(pin =>
    pin.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="text-center mt-20 font-medium text-gray-500">Loading creative ideas...</div>;

  return (
    <div className="max-w-[1600px] mx-auto px-2 sm:px-4">
      {/* CSS columns setup creates the authentic staggering effect */}
      <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-4 space-y-4">
        {filteredPins.map((pin) => (
          <div 
            key={pin._id} 
            className="break-inside-avoid bg-white rounded-2xl overflow-hidden group relative cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-2xl">
              <img 
                src={pin.imageUrl} 
                alt={pin.title}
                className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Dim Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3 z-10">
                <div className="flex justify-end">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleSave(pin._id); }}
                    className="bg-red-600 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-red-700 active:scale-95 transition-transform"
                  >
                    Save
                  </button>
                </div>
                
                <div className="flex justify-between items-center text-white">
                  <span className="text-xs bg-black/50 px-2 py-1 rounded-md max-w-[120px] truncate">
                    by {pin.user?.name || 'Creator'}
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white rounded-full text-gray-800 hover:bg-gray-100">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Details Below Pin */}
            <div className="pt-2 pb-1 px-2">
              <h3 className="font-semibold text-gray-800 text-sm truncate group-hover:text-red-600 transition-colors">
                {pin.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {filteredPins.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No pins found matching your search. Try looking for "Aesthetic" or "Living room"!
        </div>
      )}
    </div>
  );
};

export default Feed;