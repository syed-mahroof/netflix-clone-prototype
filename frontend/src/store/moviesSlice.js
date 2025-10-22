import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Async thunks
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/movies/`);
      return response.data.movies;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch movies');
    }
  }
);

export const fetchMoviesFromTMDB = createAsyncThunk(
  'movies/fetchMoviesFromTMDB',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/movies/fetch_from_tmdb/`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch from TMDB');
    }
  }
);

export const playMovie = createAsyncThunk(
  'movies/playMovie',
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/movies/${movieId}/play/`);
      return response.data.movie;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to play movie');
    }
  }
);

export const stopMovie = createAsyncThunk(
  'movies/stopMovie',
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/movies/${movieId}/stop/`);
      return response.data.movie;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to stop movie');
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [],
    selectedMovie: null,
    hoveredMovie: null,
    isPlaying: false,
    loading: false,
    error: null,
  },
  reducers: {
    setHoveredMovie: (state, action) => {
      state.hoveredMovie = action.payload;
    },
    clearHoveredMovie: (state) => {
      state.hoveredMovie = null;
    },
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload;
      state.isPlaying = true;
    },
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
      state.isPlaying = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Movies
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch from TMDB
      .addCase(fetchMoviesFromTMDB.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMoviesFromTMDB.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(fetchMoviesFromTMDB.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Play Movie
      .addCase(playMovie.fulfilled, (state, action) => {
        const index = state.movies.findIndex(m => m.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      })
      // Stop Movie
      .addCase(stopMovie.fulfilled, (state, action) => {
        const index = state.movies.findIndex(m => m.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      });
  },
});

export const {
  setHoveredMovie,
  clearHoveredMovie,
  setSelectedMovie,
  clearSelectedMovie,
  clearError,
} = moviesSlice.actions;

export default moviesSlice.reducer;