// src/components/Header.jsx

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchMoviesFromTMDB } from '../store/moviesSlice';

const Header = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('home');

  const handleFetchMovies = () => {
    dispatch(fetchMoviesFromTMDB()).then(() => {
      window.location.reload();
    });
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'tvshows', label: 'TV Shows' },
    { id: 'movies', label: 'Movies' },
    { id: 'mylist', label: 'My List' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/80 to-transparent">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo and Navigation */}
        <div className="flex items-center space-x-8">
          {/* Netflix Logo */}
          <h1 className="text-netflix-red text-3xl font-bold tracking-wider cursor-pointer hover:scale-105 transition">
            NETFLIX
          </h1>
          
          {/* Navigation Menu */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors relative ${
                  activeTab === item.id
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-netflix-red"></span>
                )}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Right side buttons */}
        <div className="flex items-center space-x-4">
          {/* Search Icon (placeholder) */}
          <button className="text-white hover:text-gray-300 transition p-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Fetch Movies Button */}
          <button
            onClick={handleFetchMovies}
            className="bg-netflix-red text-white px-4 py-2 rounded hover:bg-red-700 transition text-sm font-semibold"
          >
            Fetch Movies
          </button>

          {/* Profile Icon */}
          <div className="w-8 h-8 bg-netflix-red rounded overflow-hidden cursor-pointer hover:ring-2 ring-white transition">
            <div className="w-full h-full flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;