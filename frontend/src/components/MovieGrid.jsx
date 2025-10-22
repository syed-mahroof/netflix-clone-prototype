// src/components/MovieGrid.jsx

import React from 'react';
import { useSelector } from 'react-redux';
import MovieCard from './MovieCard';
import HeroBanner from './HeroBanner';

const MovieGrid = () => {
  const { movies, loading } = useSelector((state) => state.movies);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white px-4">
        <div className="text-center max-w-md">
          <svg className="w-24 h-24 mx-auto mb-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
          </svg>
          <h2 className="text-3xl font-bold mb-4">No Movies Available</h2>
          <p className="text-gray-400 mb-6 text-lg">
            Click "Fetch Movies" button in the header to load movies from TMDB
          </p>
          <div className="bg-gray-800 rounded-lg p-4 text-left text-sm">
            <p className="text-gray-300">
              <span className="text-netflix-red font-semibold">Note:</span> If you've already created manual movies, refresh the page to see them.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-netflix-black pt-24 pb-16">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-2">
            Popular Movies
          </h2>
          <p className="text-gray-400 text-sm">
            Hover over a movie to see preview • Click to watch
          </p>
        </div>
        
        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Info Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Showing {movies.length} movies</p>
        </div>
      </div>
    </main>
  );
};

export default MovieGrid;