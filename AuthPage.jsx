import React, { useState, useContext } from 'react';
import { AuthContext } from './AuthContext';

const AuthPage = ({ setView }) => {
  const { login, register } = useContext(AuthContext);
  const [isLogin, setIsLogin] = useState(true);
  
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      setView('feed'); // Send user straight to feed on success
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 pt-16">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md text-center border border-gray-100">
        {/* Pinterest Logo Symbol */}
        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-black text-2xl mx-auto mb-3">
          P
        </div>
        
        <h2 className="text-3xl font-semibold text-gray-800 tracking-tight mb-2">
          {isLogin ? 'Welcome to Pinterest' : 'Create your account'}
        </h2>
        <p className="text-gray-500 text-sm mb-6">Find new ideas to try</p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-4 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {!isLogin && (
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-2 border-gray-200 focus:border-red-500 rounded-2xl px-4 py-3 text-sm outline-none transition-colors"
              required
            />
          )}
          
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-2 border-gray-200 focus:border-red-500 rounded-2xl px-4 py-3 text-sm outline-none transition-colors"
            required
          />
          
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 border-gray-200 focus:border-red-500 rounded-2xl px-4 py-3 text-sm outline-none transition-colors"
            required
          />

          <button
            type="submit"
            className="bg-red-600 text-white font-semibold py-3 rounded-full mt-2 hover:bg-red-700 transition-colors active:scale-98 transform"
          >
            {isLogin ? 'Log in' : 'Get started'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-sm font-semibold text-gray-700 hover:underline"
          >
            {isLogin ? 'Not on Pinterest yet? Sign up' : 'Already a member? Log in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;