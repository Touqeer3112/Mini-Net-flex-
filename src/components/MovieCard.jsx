// // import React from 'react';
// // import { Link } from 'react-router-dom';

// // const MovieCard = ({ movie }) => {
// //   return (
// //     <Link to={`/movie/${movie.id}`} className="movie-card">
// //       <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
// //       <div className="movie-info">
// //         <h4>{movie.title}</h4>
// //         <p>⭐ {movie.vote_average}</p>
// //       </div>
// //     </Link>
// //   );
// // };

// // export default MovieCard;
// import React from 'react';
// import { motion } from 'framer-motion';

// const MovieCard = ({ movie, onClick }) => (
//   <motion.div
//     whileHover={{ scale: 1.05 }}
//     className="movie-card"
//     onClick={() => onClick(movie.id)}
//   >
//     <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
//     <div className="info">
//       <h4>{movie.title}</h4>
//       <p>⭐ {movie.vote_average}</p>
//     </div>
//   </motion.div>
// );

// export default MovieCard;
import React from 'react'

const MovieCard = ({ movie, onClick }) => (
  <div className="movie-card" onClick={onClick}>
    <img
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      alt={movie.title}
    />
    <div className="info">
      <h4>{movie.title}</h4>
      <p>⭐ {movie.vote_average}</p>
    </div>
  </div>
)

export default MovieCard
