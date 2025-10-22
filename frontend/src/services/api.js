import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// API endpoints
export const moviesAPI = {
  getAll: () => api.get('/movies/'),
  fetchFromTMDB: () => api.post('/movies/fetch_from_tmdb/'),
  play: (id) => api.post(`/movies/${id}/play/`),
  stop: (id) => api.post(`/movies/${id}/stop/`),
};

export default api;