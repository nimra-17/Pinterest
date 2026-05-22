import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { Search, Bell, MessageCircle, User as UserIcon, LogOut } from 'lucide-react';

const Navbar = ({ setView, onSearch }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white fixed top-0 w-full z-50 border-b border-gray-100 shadow-sm">
      <div className="flex items-center gap-2">
        <div 
          onClick={() => setView('feed')} 
          className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-black text-xl cursor-pointer hover:bg-red-700"
        >
          P
        </div>
        <button 
          onClick={() => setView('feed')} 
          className="bg-black text-white px-4 py-2 rounded-full font-semibold text-sm hidden sm:block"
        >
          Home
        </button>
        {user && (
          <button 
            onClick={() => setView('create')} 
            className="text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full font-semibold text-sm hidden sm:block"
          >
            Create
          </button>
        )}
      </div>

      <div className="flex-1 mx-4 max-w-4xl relative">
        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search for ideas..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-gray-100 hover:bg-gray-200 focus:bg-white border-2 border-transparent focus:border-blue-400 outline-none rounded-full py-2 pl-10 pr-4 text-sm transition-all"
        />
      </div>

      <div className="flex items-center gap-2">
        {user ? (
          <>
            <Bell className="text-gray-500 w-6 h-6 p-1 rounded-full hover:bg-gray-100 cursor-pointer" />
            <button 
              onClick={() => setView('profile')} 
              className="flex items-center gap-1 text-gray-700 hover:bg-gray-100 p-2 rounded-full font-medium text-sm"
            >
              <UserIcon className="w-5 h-5" />
              <span className="hidden md:inline font-semibold">{user.name}</span>
            </button>
            <button onClick={logout} className="text-gray-500 hover:bg-red-50 p-2 rounded-full">
              <LogOut className="w-5 h-5" />
            </button>
          </>
        ) : (
          <button 
            onClick={() => setView('login')} 
            className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-red-700"
          >
            Log in
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;