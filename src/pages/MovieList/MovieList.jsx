import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieList.css';

const MovieList = ({ movies = [] }) => {
  const navigate = useNavigate();

  return (
    <section className="movie-list">
      <h2 className="movie-list-title">Now Showing</h2>
      {movies.length === 0 ? (
        <p className="movie-list-empty">No movies available for this city.</p>
      ) : (
        <div className="movie-list-grid">
          {movies.map((movie) => (
            <button
              key={movie.id}
              type="button"
              className="movie-list-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <div className="movie-list-poster">
                <img src={movie.images?.poster?.medium || movie.posterUrl} alt={movie.title} />
              </div>
              <div className="movie-list-body">
                <div className="movie-list-meta">
                  <span>⭐ {movie.rating}</span>
                  <span>{movie.votesCount?.toLocaleString()} votes</span>
                </div>
                <h3>{movie.title}</h3>
                <p>{movie.genres?.join(' / ')}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieList;
