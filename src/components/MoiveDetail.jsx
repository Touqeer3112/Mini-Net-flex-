import React from 'react'

const MovieDetail = ({ movie, onClose, videoKey }) => (
  <div className="detail-backdrop" onClick={onClose}>
    <div className="detail-container" onClick={e => e.stopPropagation()}>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <div className="detail-info">
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <p><strong>Release:</strong> {movie.release_date}</p>
        {videoKey && (
          <button className="play-full">Play Full Movie</button>
        )}
      </div>
      <button className="close-btn" onClick={onClose}>×</button>
    </div>
  </div>
)

export default MovieDetail
