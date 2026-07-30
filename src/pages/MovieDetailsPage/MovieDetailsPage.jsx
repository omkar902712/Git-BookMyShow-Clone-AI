import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './MovieDetailsPage.css';

const MovieDetailsPage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { data, selectedCity } = useContext(BmsContext);

  const movie = data?.movies?.find((m) => m.id === movieId);
  if (!movie) return <div className="bms-movie-not-found">Movie not found.</div>;

  const movieShows = data?.shows?.filter((s) => s.movieId === movie.id) || [];
  const cityShows = movieShows.filter((s) => {
    const theatre = data.theatres.find((t) => t.id === s.theatreId);
    return theatre?.cityId === selectedCity?.id;
  });

  const availableShows = cityShows.length > 0 ? cityShows : movieShows.slice(0, 8);
  const theatreName = data.theatres.find((t) => t.id === availableShows[0]?.theatreId)?.name;

  return (
    <div className="bms-movie-details-page">
      <section
        className="bms-movie-hero"
        style={{ backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(${movie.bannerUrl})` }}
      >
        <div className="bms-hero-content max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="bms-hero-grid">
            <div className="bms-poster-card">
              <img
                src={movie.images?.poster?.medium || movie.posterUrl}
                alt={movie.title}
                className="bms-poster-image"
              />
            </div>
            <div className="bms-hero-copy">
              <div className="bms-hero-badge">{movie.certificate}</div>
              <h1 className="bms-hero-title">{movie.title}</h1>
              <div className="bms-hero-meta">
                <span>{movie.durationMinutes}m</span>
                <span>{movie.genres?.join(', ')}</span>
                <span>{selectedCity?.name || 'Pune'}</span>
              </div>

              <div className="bms-hero-actions">
                <button className="bms-book-btn" onClick={() => availableShows[0] && navigate(`/booking/${availableShows[0].id}`)}>
                  Book tickets
                </button>
                <button className="bms-wishlist-btn">I'm interested</button>
              </div>

              <div className="bms-hero-stats">
                <div>
                  <span className="bms-stat-value">{movie.rating}</span>
                  <p>IMDb style rating</p>
                </div>
                <div>
                  <span className="bms-stat-value">{movie.votesCount?.toLocaleString()}</span>
                  <p>votes</p>
                </div>
                <div>
                  <span className="bms-stat-value">{movie.languages?.join(', ')}</span>
                  <p>languages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <section className="bms-movie-overview grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="bms-overview-card">
            <h2>About the movie</h2>
            <p>{movie.description || 'A thrilling cinematic experience with action, drama and spectacular visuals.'}</p>
          </div>

          <div className="bms-details-card">
            <h3>Top offers for you</h3>
            <ul>
              <li>Use code <strong>BOOK10</strong> for 10% off on ticket bookings.</li>
              <li>Flat ₹50 cashback on select payment wallets.</li>
              <li>Save more with combo offers on popcorn and drinks.</li>
            </ul>
          </div>
        </section>

        <section className="bms-showtimes-section">
          <div className="bms-section-heading">
            <h2>Showtimes</h2>
            <p>Choose a show in {selectedCity?.name}</p>
          </div>

          <div className="bms-showtime-grid">
            {availableShows.map((show) => {
              const theatre = data.theatres.find((t) => t.id === show.theatreId);
              return (
                <div key={show.id} className="bms-showtime-card">
                  <div className="bms-showtime-header">
                    <div>
                      <p className="bms-showtime-theatre">{theatre?.name}</p>
                      <p className="bms-showtime-location">{theatre?.address}</p>
                    </div>
                    <span className="bms-showtime-tag">{show.format || '4K DOLBY'}</span>
                  </div>
                  <div className="bms-showtime-info">
                    <span>{show.showTime || '02:30 PM'}</span>
                    <span>₹{show.price || 299}</span>
                  </div>
                  <button className="bms-showtime-book" onClick={() => navigate(`/booking/${show.id}`)}>
                    Book now
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MovieDetailsPage;
