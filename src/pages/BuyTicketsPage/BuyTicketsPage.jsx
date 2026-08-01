import React, { useContext, useEffect, useState } from 'react';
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
  const stateCities = data?.cities?.filter((city) => city.state === selectedCity?.state).map((city) => city.name).join(', ');
  const cityTheatresWithShows = cityTheatres.filter((theatre) =>
    data?.shows?.some((s) => s.movieId === movie.id && s.theatreId === theatre.id)
  );
  const cityShows = data?.shows?.filter(
    (s) => s.movieId === movie.id && cityTheatresWithShows.some((t) => t.id === s.theatreId)
  ) || [];
  const defaultShow = location.state?.show || cityShows[0] || null;
  const initialShow = location.state?.show || (cityTheatresWithShows.length === 1 ? cityShows[0] : null);

  const [selectedShow, setSelectedShow] = useState(initialShow);

  useEffect(() => {
    if (!selectedShow && cityTheatresWithShows.length === 1 && cityShows[0]) {
      setSelectedShow(cityShows[0]);
    }
  }, [cityShows, cityTheatresWithShows.length, selectedShow]);

  const selectedTheatre = selectedShow
    ? data?.theatres?.find((t) => t.id === selectedShow.theatreId)
    : cityTheatresWithShows.length === 1
      ? cityTheatresWithShows[0]
      : null;

  const handleSelectShow = (show) => {
    setSelectedShow(show);
  };

  if (!movie) {
    return <div className="bms-container">Movie details unavailable.</div>;
  }

  return (
    <div className="bms-buy-tickets-page">
      {/* Header Info Banner */}
      <header className="bms-tickets-header">
        <h1>{movie.title} - {selectedCity?.name || 'Choose City'}</h1>
        <div className="bms-tickets-meta">
          <span className="bms-badge">{movie.certificate || 'UA'}</span>
          <span>{Array.isArray(movie.genres) ? movie.genres.join(', ') : movie.genre}</span>
        </div>
      </header>

      {/* Booking Summary */}
      <section className="bms-booking-summary">
        <div className="bms-summary-item">
          <span className="bms-summary-label">State:</span>
          <span>{selectedCity?.state || 'N/A'}</span>
        </div>
        <div className="bms-summary-item">
          <span className="bms-summary-label">Cities:</span>
          <span>{stateCities || selectedCity?.name || 'N/A'}</span>
        </div>
        <div className="bms-summary-item">
          <span className="bms-summary-label">Theater:</span>
          <span>{selectedTheatre?.name || 'Choose a theatre'}</span>
        </div>
        <div className="bms-summary-item">
          <span className="bms-summary-label">Show Time:</span>
          <span>{selectedShow?.showTime || defaultShow?.showTime || 'Select a showtime'}</span>
        </div>
      </section>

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
                {shows.length > 0 ? shows.map((show) => (
                  <button
                    key={show.id}
                    className={`bms-showtime-btn ${selectedShow?.id === show.id ? 'selected-show' : ''}`}
                    onClick={() => {
                      handleSelectShow(show);
                      navigate(`/booking/${show.id}`);
                    }}
                  >
                    {show.showTime}
                  </button>
                )) : (
                  <div className="bms-no-shows">No showtimes available for this theatre.</div>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};

export default BuyTicketsPage;