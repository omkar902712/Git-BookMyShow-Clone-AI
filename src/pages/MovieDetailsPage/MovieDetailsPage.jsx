import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './MovieDetailsPage.css';

const MovieDetailsPage = () => {
  // Support both :movieId and :id param definitions from router
  const params = useParams();
  const movieId = params.movieId || params.id;
  const navigate = useNavigate();
  
  const { data, selectedCity } = useContext(BmsContext);

  // 1. Fetch Movie
  const movie = data?.movies?.find((m) => String(m.id) === String(movieId));

  if (!movie) {
    return <div className="bms-movie-not-found">Movie not found.</div>;
  }

  // 2. Fetch Associated Shows & Data
  const movieShows = data?.shows?.filter((s) => s.movieId === movie.id) || [];
  const cityShows = movieShows.filter((s) => {
    const theatre = data?.theatres?.find((t) => t.id === s.theatreId);
    return theatre?.cityId === selectedCity?.id;
  });

  const availableShows = cityShows.length > 0 ? cityShows : movieShows.slice(0, 8);
  const castList = data?.cast?.filter((c) => movie.castIds?.includes(c.id)).slice(0, 8) || [];
  const crewList = data?.crew?.filter((c) => movie.crewIds?.includes(c.id)).slice(0, 8) || [];
  const movieReviews = data?.reviews?.filter((r) => r.movieId === movie.id) || [];
  const topReviews = movieReviews.slice(0, 2);

  // 3. Formatting Helpers
  const formatTags = Array.from(new Set(availableShows.map((s) => s.format))).filter(Boolean);
  if (formatTags.length === 0) formatTags.push('2D', 'DOLBY CINEMA 2D', '4DX', 'MX4D', 'IMAX 2D');
  
  const displayFormats = formatTags.slice(0, 5).join(', ');
  const extraFormats = formatTags.length > 5 ? ` +${formatTags.length - 5}` : '';

  const languages = movie.languages || ['English', 'Hindi'];
  const displayLanguages = Array.isArray(languages) ? languages.slice(0, 2).join(', ') : languages;
  const extraLanguages = Array.isArray(languages) && languages.length > 2 ? `, +${languages.length - 2}` : '';

  const formatDuration = (mins) => {
    if (!mins) return '2h 55m';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  // 4. Navigation Handler
  const handleBookTickets = () => {
    // Navigates to Buy Tickets page passing the movie ID and state object
    navigate(`/buytickets/${movie.id}`, { state: { movie, show: availableShows[0] } });
  };

  return (
    <div className="bms-movie-details-page">
      {/* Hero Banner Section */}
      <section
        className="bms-movie-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, #1A1A1A 24.97%, #1A1A1A 38.3%, rgba(26, 26, 26, 0.04) 97.47%, #1A1A1A 100%), url(${movie.images?.banner || movie.bannerUrl})`,
        }}
      >
        <div className="bms-hero-container">
          <button type="button" className="bms-share-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            Share
          </button>

          <div className="bms-hero-content">
            {/* Poster Card */}
            <div className="bms-poster-wrapper">
              <div className="bms-poster-card">
                <img
                  src={movie.images?.poster?.medium || movie.posterUrl}
                  alt={movie.title}
                  className="bms-poster-image"
                />
                <div className="bms-trailer-badge">
                  <span className="bms-play-icon">▶</span>
                  Trailers ({movie.trailerCount || 8})
                </div>
                <div className="bms-poster-footer">In cinemas</div>
              </div>
            </div>

            {/* Movie Details Header */}
            <div className="bms-hero-details">
              <h1 className="bms-movie-title">{movie.title}</h1>

              {/* Rating Section */}
              <div className="bms-rating-banner">
                <div className="bms-rating-left">
                  <span className="bms-star-icon">★</span>
                  <span className="bms-rating-val">{movie.rating || '9.2'}/10</span>
                  <span className="bms-votes-count">
                    ({movie.votesCount ? `${(movie.votesCount / 1000).toFixed(0)}K+` : '141K+'} Votes)
                  </span>
                  <span className="bms-arrow-icon">›</span>
                </div>
                <button type="button" className="bms-rate-now-btn">Rate now</button>
              </div>

              {/* Meta information */}
              <div className="bms-meta-row">
                <span>{formatDuration(movie.durationMinutes || movie.duration)}</span>
                <span className="bms-dot">•</span>
                <span>{Array.isArray(movie.genres) ? movie.genres.join(', ') : movie.genre || 'Action, Comedy'}</span>
                <span className="bms-dot">•</span>
                <span>{movie.certificate || 'UA'}</span>
                <span className="bms-dot">•</span>
                <span>{movie.releaseDate || '17 Jul, 2026'}</span>
              </div>

              {/* Tags */}
              <div className="bms-tags-row">
                <span className="bms-chip">{displayFormats}{extraFormats}</span>
                <span className="bms-chip">{displayLanguages}{extraLanguages}</span>
              </div>

              {/* Primary Call To Action */}
              <div className="bms-action-row">
                <button
                  type="button"
                  className="bms-book-tickets-btn"
                  onClick={handleBookTickets}
                >
                  Book tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <main className="bms-main-content">
        <section className="bms-movie-overview">
          <div className="bms-overview-card">
            <h2>About the movie</h2>
            <p>{movie.description || 'A new adventure, loaded with drama, action, and entertainment.'}</p>
          </div>

          <div className="bms-offers-card">
            <h3>Top offers for you</h3>
            <div className="bms-top-offers">
              <div className="bms-offer-item">
                <p>Enjoy B1G1 Ticket Free!* with Bandhan Bank offer.</p>
                <span>Tap to view details</span>
              </div>
              <div className="bms-offer-item">
                <p>Buy 1 get 1 Popcorn Combo at ₹99.</p>
                <span>Tap to view details</span>
              </div>
            </div>
          </div>
        </section>

        {/* Cast Section */}
        {castList.length > 0 && (
          <section className="bms-section">
            <h2>Cast</h2>
            <div className="bms-people-grid">
              {castList.map((cast) => (
                <div key={cast.id} className="bms-person-card">
                  <img src={cast.imageUrl} alt={cast.name} />
                  <h4>{cast.name}</h4>
                  <p>{cast.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Crew Section */}
        {crewList.length > 0 && (
          <section className="bms-section">
            <h2>Crew</h2>
            <div className="bms-people-grid">
              {crewList.map((crew) => (
                <div key={crew.id} className="bms-person-card">
                  <img src={crew.imageUrl} alt={crew.name} />
                  <h4>{crew.name}</h4>
                  <p>{crew.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Reviews Section */}
        {movieReviews.length > 0 && (
          <section className="bms-section">
            <div className="bms-section-header">
              <h2>Top reviews</h2>
              <span className="bms-link-text">{movieReviews.length} reviews ›</span>
            </div>
            <div className="bms-review-grid">
              {topReviews.map((review) => (
                <div key={review.id} className="bms-review-card">
                  <div className="bms-review-header">
                    <div>
                      <p className="bms-review-author">{review.userName}</p>
                      <p className="bms-review-sub">Booked on BookMyShow</p>
                    </div>
                    <span className="bms-review-score">★ {review.rating}/10</span>
                  </div>
                  <p className="bms-review-body">{review.comment}</p>
                </div>
              ))}
            </div>
          </section> 
        )}
      </main>
    </div>
  );
};

export default MovieDetailsPage;