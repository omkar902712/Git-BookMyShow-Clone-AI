import React, { useContext, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './BuyTicketsPage.css';

const BuyTicketsPage = () => {
  const { movieId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { data, selectedCity } = useContext(BmsContext);

  // Retrieve movie passed via route state, or fallback to Context lookup
  const movie = location.state?.movie || data?.movies?.find((m) => String(m.id) === String(movieId));

  // Get theatres in the current city
  const cityTheatres = data?.theatres?.filter((t) => t.cityId === selectedCity?.id) || [];

  if (!movie) {
    return <div className="bms-container">Movie details unavailable.</div>;
  }

  return (
    <div className="bms-buy-tickets-page">
      {/* Header Info Banner */}
      <header className="bms-tickets-header">
        <h1>{movie.title} - {selectedCity?.name || 'Select City'}</h1>
        <div className="bms-tickets-meta">
          <span className="bms-badge">{movie.certificate || 'UA'}</span>
          <span>{Array.isArray(movie.genres) ? movie.genres.join(', ') : movie.genre}</span>
        </div>
      </header>

      {/* Main Shows & Theatres List */}
      <main className="bms-theatres-list">
        {cityTheatres.map((theatre) => {
          const shows = data?.shows?.filter(
            (s) => s.movieId === movie.id && s.theatreId === theatre.id
          ) || [];

          return (
            <div key={theatre.id} className="bms-theatre-card">
              <div className="bms-theatre-info">
                <h3>{theatre.name}</h3>
              </div>
              <div className="bms-showtimes-grid">
                {shows.map((show) => (
                  <button
                    key={show.id}
                    className="bms-showtime-btn"
                    onClick={() => navigate(`/seat-layout/${show.id}`)}
                  >
                    {show.time}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};

export default BuyTicketsPage;