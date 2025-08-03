// import axios from 'axios';
// const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
// const BASE = 'https://api.themoviedb.org/3';

// export const fetchTrending = () =>
//   axios.get(`${BASE}/trending/movie/week?api_key=${API_KEY}`);

// export const searchMovie = (q) =>
//   axios.get(`${BASE}/search/movie?api_key=${API_KEY}&query=${q}`);

// export const getMovieDetails = (id) =>
//   axios.get(`${BASE}/movie/${id}?api_key=${API_KEY}`);

// export const getMovieVideos = (id) =>
//   axios.get(`${BASE}/movie/${id}/videos?api_key=${API_KEY}`);
// import axios from 'axios';
// const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
// const BASE = 'https://api.themoviedb.org/3';

// export const fetchTrending = () =>
//   axios.get(`${BASE}/trending/movie/week?api_key=${API_KEY}`);

// export const searchMovie = (q) =>
//   axios.get(`${BASE}/search/movie?api_key=${API_KEY}&query=${q}`);

// export const getMovieDetails = (id) =>
//   axios.get(`${BASE}/movie/${id}?api_key=${API_KEY}`);

// export const getMovieVideos = (id) =>
//   axios.get(`${BASE}/movie/${id}/videos?api_key=${API_KEY}`);
import axios from 'axios'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'

export const fetchTrending = () => axios.get(`${BASE}/trending/movie/week?api_key=${API_KEY}`)
export const searchMovie = (q) => axios.get(`${BASE}/search/movie?api_key=${API_KEY}&query=${q}`)
export const getMovieDetails = (id) => axios.get(`${BASE}/movie/${id}?api_key=${API_KEY}`)
export const getMovieVideos = (id) => axios.get(`${BASE}/movie/${id}/videos?api_key=${API_KEY}`)
