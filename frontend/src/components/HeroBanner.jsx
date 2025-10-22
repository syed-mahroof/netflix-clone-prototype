// src/components/HeroBanner.jsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedMovie, playMovie } from '../store/moviesSlice';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

const HeroBanner = () => {
  const dispatch = useDispatch();
  const { movies } = useSelector((state) => state.movies);
  
  // Get featured movie (first movie)
  const featuredMovie = movies[0];

  if (!featuredMovie) return null;

  const handlePlay = () => {
    dispatch(playMovie(featuredMovie.id));
    dispatch(setSelectedMovie(featuredMovie));
  };

  return (
    <div className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={featuredMovie.backdrop_url || featuredMovie.poster_url}
          alt={featuredMovie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/1920x1080/1a1a1a/666666?text=Featured+Movie';
          }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl space-y-4">
            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              {featuredMovie.title}
            </h1>

            {/* Rating & Year */}
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-green-500 font-bold border border-green-500 px-2 py-0.5">
                {(featuredMovie.vote_average * 10).toFixed(0)}% Match
              </span>
              {featuredMovie.release_date && (
                <span className="text-gray-300">
                  {new Date(featuredMovie.release_date).getFullYear()}
                </span>
              )}
              <span className="text-gray-300">★ {featuredMovie.vote_average?.toFixed(1)}</span>
            </div>

            {/* Overview */}
            {featuredMovie.overview && (
              <p className="text-white text-base md:text-lg leading-relaxed line-clamp-3 max-w-xl">
                {featuredMovie.overview}
              </p>
            )}

            {/* Buttons */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={handlePlay}
                className="flex items-center space-x-2 bg-white hover:bg-gray-200 text-black px-8 py-3 rounded font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                <FaPlay />
                <span>Play</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-gray-500/70 hover:bg-gray-500/90 text-white px-8 py-3 rounded font-bold text-lg transition-all backdrop-blur-sm">
                <FaInfoCircle />
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;