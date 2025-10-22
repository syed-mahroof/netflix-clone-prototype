// src/components/VideoPlayer.jsx

import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelectedMovie, stopMovie } from '../store/moviesSlice';
import { FaArrowLeft, FaTimes, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

const VideoPlayer = () => {
  const dispatch = useDispatch();
  const { selectedMovie } = useSelector((state) => state.movies);
  const [showControls, setShowControls] = useState(true);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    let timeout;
    
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleBack();
      if (e.key === ' ') {
        e.preventDefault();
        if (videoRef.current) {
          if (videoRef.current.paused) {
            videoRef.current.play();
          } else {
            videoRef.current.pause();
          }
        }
      }
      if (e.key === 'm' || e.key === 'M') {
        setMuted(!muted);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Auto-play video
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('Autoplay prevented:', err);
      });
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timeout);
      document.body.style.overflow = 'auto';
    };
  }, [muted]);

  const handleBack = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (selectedMovie) {
      dispatch(stopMovie(selectedMovie.id));
    }
    dispatch(clearSelectedMovie());
  };

  if (!selectedMovie) return null;

  return (
    <div className="fixed inset-0 bg-black z-50">
      
      {/* Top Controls */}
      <div className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 via-black/50 to-transparent p-6 transition-opacity duration-300 ${
        showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 bg-black/70 hover:bg-black backdrop-blur-sm text-white px-5 py-3 rounded-full transition-all shadow-lg"
          >
            <FaArrowLeft />
            <span className="font-semibold">Back to Browse</span>
          </button>

          <button
            onClick={() => setMuted(!muted)}
            className="bg-black/70 hover:bg-black backdrop-blur-sm text-white p-3 rounded-full transition-all shadow-lg"
          >
            {muted ? <FaVolumeMute className="text-xl" /> : <FaVolumeUp className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={handleBack}
        className={`fixed top-6 right-6 z-50 bg-black/70 hover:bg-black backdrop-blur-sm text-white p-3 rounded-full transition-all shadow-lg ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <FaTimes className="text-xl" />
      </button>

      {/* Video Player */}
      <div className="w-full h-full flex items-center justify-center">
        {selectedMovie.stream_url ? (
          <video
            ref={videoRef}
            src={selectedMovie.stream_url}
            controls
            autoPlay
            muted={muted}
            className="w-full h-full"
            style={{ maxHeight: '100vh', objectFit: 'contain', backgroundColor: '#000' }}
            onError={(e) => {
              console.error('Video error:', e);
            }}
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="text-center text-white">
            <div className="mb-6">
              <svg className="w-24 h-24 mx-auto text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-2xl mb-4">No video available</p>
            <button
              onClick={handleBack}
              className="bg-white text-black px-6 py-3 rounded font-semibold hover:bg-gray-200 transition"
            >
              Go Back
            </button>
          </div>
        )}
      </div>

      {/* Bottom Info */}
      <div className={`fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 transition-opacity duration-300 ${
        showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="max-w-4xl">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-3">
            {selectedMovie.title}
          </h1>
          {selectedMovie.overview && (
            <p className="text-gray-300 text-base md:text-lg mb-4 line-clamp-2">
              {selectedMovie.overview}
            </p>
          )}
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            {selectedMovie.vote_average && (
              <div className="flex items-center space-x-2">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="text-white text-lg font-semibold">
                  {selectedMovie.vote_average.toFixed(1)}
                </span>
              </div>
            )}
            <span>•</span>
            <span>Press ESC to exit</span>
            <span>•</span>
            <span>Press SPACE to pause/play</span>
            <span>•</span>
            <span>Press M to mute</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;