import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from './store/moviesSlice';
import Header from './components/Header';
import MovieGrid from './components/MovieGrid';
import VideoPlayer from './components/VideoPlayer';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const dispatch = useDispatch();
  const { isPlaying, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-netflix-black">
      {error && <ErrorMessage message={error} />}
      
      {isPlaying ? (
        <VideoPlayer />
      ) : (
        <>
          <Header />
          <MovieGrid />
        </>
      )}
    </div>
  );
}

export default App;
