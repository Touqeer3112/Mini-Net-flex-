// const API_KEY = '3bad5f250f6e97af9dedd3c94b1a84f0' // Replace with your actual TMDB API key
// const BASE_URL = 'https://api.themoviedb.org/3'

// const requests = {
//   fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`,
//   fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
//   fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
//   fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
//   fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
//   searchMovies: `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=`,
// }

// export default requests

// const BASE_URL = '3bad5f250f6e97af9dedd3c94b1a84f0'

// const requests = {
//   fetchTrending: `${BASE_URL}/trending/all/week?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US`,
//   fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US`,
//   fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=28`,
//   fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=35`,
//   fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=99`,
//   searchMovies: `${BASE_URL}/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&query=`,
// }

// export default requests


// const BASE_URL = 'https://api.themoviedb.org/3';
// const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// // Verify API key is loaded
// if (!API_KEY) {
//   console.error('TMDB API key is missing!');
// }

// const requests = {
//   fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`,
//   fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
//   fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
//   fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
//   fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
//   searchMovies: `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=`
// };

// export default requests;
const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const requests = {
  fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
  searchMovies: `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=`
};

export default requests;