import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import requests from '../api';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await axios.get(requests.getMovieDetails(id));
      setMovie(res.data);
    };

    fetchDetails();
  }, [id]);

  return movie ? (
    <div className="detail-page">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} />
      <div className="detail-content">
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
        <p><strong>Release:</strong> {movie.release_date}</p>
      </div>
    </div>
  ) : (
    <p>Loading...</p>
  );
};

export default MovieDetail;
