// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import requests from '../api';
// // import MovieCard from '../components/MovieCard';
// // import SearchBar from '../components/SearchBar';

// // const Home = () => {
// //   const [movies, setMovies] = useState([]);

// //   const fetchTrending = async () => {
// //     const res = await axios.get(requests.fetchTrending);
// //     setMovies(res.data.results);
// //   };

// //   const searchMovie = async (query) => {
// //     const res = await axios.get(requests.searchMovie(query));
// //     setMovies(res.data.results);
// //   };

// //   useEffect(() => {
// //     fetchTrending();
// //   }, []);

// //   return (
// //     <div className="home">
// //       <SearchBar onSearch={searchMovie} />
// //       <div className="movie-grid">
// //         {movies.map((movie) => (
// //           <MovieCard key={movie.id} movie={movie} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;
// import React, { useEffect, useState } from 'react';
// import {
//   fetchTrending,
//   searchMovie,
//   getMovieVideos,
// } from '../api/tmdb';
// import SearchBar from '../components/SearchBar';
// import MovieCard from '../components/MovieCard';
// import TrailerModal from '../components/TrailerModal';

// const Home = () => {
//   const [movies, setMovies] = useState([]);
//   const [trailerKey, setTrailerKey] = useState(null);

//   const loadTrending = () => fetchTrending().then((r) => setMovies(r.data.results));

//   const doSearch = (q) => searchMovie(q).then((r) => setMovies(r.data.results));

//   useEffect(loadTrending, []);

//   const openTrailer = (id) => {
//     getMovieVideos(id).then((r) => {
//       const trailer = r.data.results.find(v => v.type === 'Trailer');
//       if (trailer) setTrailerKey(trailer.key);
//       else alert('Trailer not available!');
//     });
//   };

//   return (
//     <div className="home">
//       <SearchBar onSearch={doSearch} />
//       <div className="grid">
//         {movies.map(m => (
//           <MovieCard key={m.id} movie={m} onClick={openTrailer} />
//         ))}
//       </div>
//       <TrailerModal
//         show={!!trailerKey}
//         videoKey={trailerKey}
//         onClose={() => setTrailerKey(null)}
//       />
//     </div>
//   );
// };

// export default Home;
import React, { useEffect, useState } from 'react'
import {
  fetchTrending,
  searchMovie,
  getMovieDetails,
  getMovieVideos
} from '../api/tmdb'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MovieCard from '../components/MovieCard'
import MovieDetail from '../components/MoiveDetail'
import TrailerModal from '../components/TrailerModal'

const Home = () => {
  const [movies, setMovies] = useState([])
  const [selected, setSelected] = useState(null)
  const [videoKey, setVideoKey] = useState(null)

  useEffect(() => {
    fetchTrending().then(res => setMovies(res.data.results))
  }, [])

  const onSearch = query => {
    if (query.trim()) searchMovie(query).then(res => setMovies(res.data.results))
  }

  const onSelect = id => {
    getMovieDetails(id).then(res => {
      setSelected(res.data)
      getMovieVideos(id).then(r => {
        const trailer = r.data.results.find(v => v.type === 'Trailer')
        setVideoKey(trailer?.key)
      })
    })
  }

  return (
    <>
      <Navbar onSearch={onSearch} />
      <Hero />
      <div className="movie-grid">
        {movies.map(m => (
          <MovieCard key={m.id} movie={m} onClick={() => onSelect(m.id)} />
        ))}
      </div>

      {selected && (
        <MovieDetail
          movie={selected}
          onClose={() => { setSelected(null); setVideoKey(null) }}
          videoKey={videoKey}
        />
      )}

      <TrailerModal
        show={!!videoKey}
        videoKey={videoKey}
        onClose={() => setVideoKey(null)}
      />
    </>
  )
}

export default Home
