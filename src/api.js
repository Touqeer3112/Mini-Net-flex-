const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const requests = {
  fetchTrending: `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  searchMovie: (query) => `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,
  getMovieDetails: (id) => `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
  getMovieVideo: (id) => `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
};

export default requests;
