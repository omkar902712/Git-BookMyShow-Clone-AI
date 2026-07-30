import React, { useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './HomePage.css';

function HomePage() {
  const { data, selectedCity } = useContext(BmsContext);
  const navigate = useNavigate();
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedFormats, setSelectedFormats] = useState([]);

  const cityMovies = useMemo(() => {
    const cityMovieIds = new Set(
      data?.shows
        ?.filter((show) => {
          const theatre = data?.theatres?.find((t) => t.id === show.theatreId);
          return theatre?.cityId === selectedCity?.id;
        })
        .map((show) => show.movieId) || []
    );
    return data?.movies?.filter((movie) => cityMovieIds.has(movie.id)) || [];
  }, [data, selectedCity?.id]);

  const allLanguages = useMemo(
    () => Array.from(new Set(data?.movies?.flatMap((movie) => movie.languages || []) || [])).sort(),
    [data]
  );

  const allGenres = useMemo(
    () => Array.from(new Set(data?.movies?.flatMap((movie) => movie.genres || []) || [])).sort(),
    [data]
  );

  const allFormats = useMemo(
    () => Array.from(new Set(data?.shows?.map((show) => show.format).filter(Boolean) || [])).sort(),
    [data]
  );

  const filteredMovies = useMemo(() => {
    return cityMovies.filter((movie) => {
      if (selectedLanguages.length > 0 && !movie.languages?.some((lang) => selectedLanguages.includes(lang))) {
        return false;
      }
      if (selectedGenres.length > 0 && !movie.genres?.some((genre) => selectedGenres.includes(genre))) {
        return false;
      }
      if (
        selectedFormats.length > 0 &&
        !data?.shows?.some((show) => show.movieId === movie.id && selectedFormats.includes(show.format))
      ) {
        return false;
      }
      return true;
    });
  }, [cityMovies, selectedGenres, selectedLanguages, selectedFormats, data]);

  const toggleValue = (value, setter, selected) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const clearFilters = () => {
    setSelectedLanguages([]);
    setSelectedGenres([]);
    setSelectedFormats([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 pb-16">
      <section className="bms-home-hero">
        <div className="bms-hero-bg" style={{ backgroundImage: `url(${cityMovies[0]?.bannerUrl || ''})` }}>
          <div className="bms-hero-overlay">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
              <div className="bms-hero-top">
                <div className="bms-hero-copy-wrapper">
                  <span className="bms-hero-badge">Now Showing in {selectedCity?.name || 'Your City'}</span>
                  <h1 className="bms-hero-title">Find movie shows, cinemas and offers near you</h1>
                  <p className="bms-hero-copy">Search for movies, filter by language or genre, and book tickets instantly.</p>
                </div>
                <div className="bms-hero-search-wrap">
                  <input
                    type="text"
                    placeholder="Search for Movies, Events, Plays, Sports and Activities"
                    className="bms-hero-search"
                    onClick={() => {}}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bms-home-main max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        <div className="bms-home-grid">
          <aside className="bms-filter-panel">
            <div className="bms-filter-card">
              <h2>Filters</h2>

              <div className="bms-filter-group">
                <div className="bms-filter-group-head">
                  <span>Languages</span>
                  <button className="bms-link-button" type="button" onClick={() => setSelectedLanguages([])}>Clear</button>
                </div>
                <div className="bms-filter-tags">
                  {allLanguages.map((language) => (
                    <button
                      key={language}
                      type="button"
                      className={`bms-filter-chip ${selectedLanguages.includes(language) ? 'active' : ''}`}
                      onClick={() => toggleValue(language, setSelectedLanguages, selectedLanguages)}
                    >
                      {language}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bms-filter-group">
                <div className="bms-filter-group-head">
                  <span>Genres</span>
                  <button className="bms-link-button" type="button" onClick={() => setSelectedGenres([])}>Clear</button>
                </div>
                <div className="bms-filter-tags">
                  {allGenres.map((genre) => (
                    <button
                      key={genre}
                      type="button"
                      className={`bms-filter-chip ${selectedGenres.includes(genre) ? 'active' : ''}`}
                      onClick={() => toggleValue(genre, setSelectedGenres, selectedGenres)}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bms-filter-group">
                <div className="bms-filter-group-head">
                  <span>Format</span>
                  <button className="bms-link-button" type="button" onClick={() => setSelectedFormats([])}>Clear</button>
                </div>
                <div className="bms-filter-tags">
                  {allFormats.map((format) => (
                    <button
                      key={format}
                      type="button"
                      className={`bms-filter-chip ${selectedFormats.includes(format) ? 'active' : ''}`}
                      onClick={() => toggleValue(format, setSelectedFormats, selectedFormats)}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" className="bms-browse-btn" onClick={() => navigate('/shows')}>Browse by Cinemas</button>
              <button type="button" className="bms-clear-all-btn" onClick={clearFilters}>Clear All</button>
            </div>
          </aside>

          <div className="bms-movie-content">
            <div className="bms-movie-header">
              <div>
                <h2>Movies in {selectedCity?.name}</h2>
                <p className="text-sm text-gray-500">{filteredMovies.length} active titles</p>
              </div>
              <div className="bms-movie-tags">
                {allLanguages.slice(0, 7).map((tag) => (
                  <span key={tag} className="bms-movie-tag">{tag}</span>
                ))}
              </div>
            </div>

            <div className="bms-coming-soon-banner">
              <span>Coming Soon</span>
              <a href="#" className="bms-coming-soon-link">Explore Upcoming Movies ›</a>
            </div>

            <div className="bms-movie-grid">
              {filteredMovies.map((movie) => (
                <div
                  key={movie.id}
                  className="bms-movie-card"
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  <img src={movie.images?.poster?.medium || movie.posterUrl} alt={movie.title} />
                  <div className="bms-movie-card-body">
                    <div className="bms-movie-card-top">
                      <span className="bms-movie-rate">⭐ {movie.rating}</span>
                      <span className="bms-movie-votes">{movie.votesCount?.toLocaleString()} Votes</span>
                    </div>
                    <h3>{movie.title}</h3>
                    <p>{movie.genres?.join('/')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;