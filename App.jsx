import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AuthPage from './AuthPage';
import Feed from './Feed';
import CreatePin from './CreatePin'; 

function App() {
  const [view, setView] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <Navbar setView={setView} onSearch={setSearchQuery} />

      <main className="pt-24 pb-12">
        {view === 'feed' && (
          // 2. Load the dynamic masonry grid component
          <Feed searchQuery={searchQuery} /> 
        )}

        {view === 'login' && (
          <AuthPage setView={setView} />
        )}

        {view === 'create' && (
          <CreatePin setView={setView} />
        )}

        {view === 'profile' && (
          <div className="text-center mt-20 p-8">
            <h1 className="text-3xl font-bold text-gray-800">Your Saved Profile Board</h1>
            <p className="text-gray-500">View your saved and custom created pins here.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;