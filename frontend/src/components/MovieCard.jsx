// src/components/MovieCard.jsx

import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setSelectedMovie, playMovie } from '../store/moviesSlice';
import { FaPlay, FaStar } from 'react-icons/fa';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [imageError, setImageError] = useState(false);
  const videoRef = useRef(null);
  const hoverTimerRef = useRef(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute('src');
        videoRef.current.load();
      }
    };
  }, []);

  const startVideo = () => {
    if (videoRef.current && movie.preview_url) {
      const playPromise = videoRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(error => {
            console.log('Playback prevented:', error.message);
            setIsPlaying(false);
          });
      }
    }
  };

  const stopVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    
    // Start playing after 1 second
    hoverTimerRef.current = setTimeout(() => {
      startVideo();
    }, 1000);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    setIsHovered(false);
    stopVideo();
  };

  const handleClick = (e) => {
    e.preventDefault();
    stopVideo();
    dispatch(playMovie(movie.id));
    dispatch(setSelectedMovie(movie));
  };

  const getPosterUrl = () => {
    if (imageError) {
      return `https://via.placeholder.com/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`;
    }
    return movie.poster_url || `https://via.placeholder.com/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`;
  };

  return (
    <div
      className="relative cursor-pointer transition-all duration-300 rounded-md overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        zIndex: isHovered ? 20 : 1,
      }}
    >
      {/* Aspect Ratio Container */}
      <div 
        className="relative w-full bg-gray-900"
        style={{ paddingBottom: '150%' }}
      >
        {/* Movie Poster */}
        <img
          src={getPosterUrl()}
          alt={movie.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
          onError={() => setImageError(true)}
          loading="lazy"
        />

        {/* Video Element - Always in DOM */}
        <video
          ref={videoRef}
          src={movie.preview_url}
          loop
          muted
          playsInline
          preload="metadata"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
          onLoadedData={() => {
            console.log('Video loaded:', movie.title);
          }}
          onError={(e) => {
            console.log('Video error:', movie.title, e);
            setIsPlaying(false);
          }}
        />

        {/* Hover Overlay */}
        <div 
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-4">
            
            {/* Title */}
            <h3 className="text-white font-bold text-sm md:text-base mb-2 line-clamp-2">
              {movie.title}
            </h3>
            
            {/* Rating & Status */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <FaStar className="text-yellow-400 text-xs" />
                <span className="text-white text-xs font-medium">
                  {movie.vote_average?.toFixed(1) || 'N/A'}
                </span>
              </div>
              {isPlaying ? (
                <span className="text-green-400 text-xs flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                  Playing
                </span>
              ) : isHovered ? (
                <span className="text-gray-400 text-xs">Hover 1s to preview</span>
              ) : null}
            </div>

            {/* Play Button */}
            <button
              onClick={handleClick}
              className="flex items-center justify-center space-x-2 bg-white hover:bg-gray-200 text-black px-4 py-2.5 rounded transition w-full font-bold text-sm shadow-lg"
            >
              <FaPlay className="text-xs" />
              <span>Play Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;