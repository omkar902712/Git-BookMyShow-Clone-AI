import React, { useContext, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BmsContext } from '../../../context/BmsContext';
import './Movies.css';

const Movies = () => {
  const { cityId } = useParams();
  const { data } = useContext(BmsContext);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const city = data?.cities?.find((cityData) => cityData.id === cityId);

  const cityMovieIds = useMemo(() => {
    return new Set(
      data?.shows
        ?.filter((show) => {
          const theatre = data?.theatres?.find((t) => t.id === show.theatreId);
          return theatre?.cityId === cityId;
        })
        .map((show) => show.movieId) || []
    );
  }, [data, cityId]);

  const cityMovies = useMemo(
    () => data?.movies?.filter((movie) => cityMovieIds.has(movie.id)) || [],
    [data, cityMovieIds]
  );

  const allGenres = useMemo(
    () => Array.from(new Set(data?.movies?.flatMap((movie) => movie.genres || []) || [])).sort(),
    [data]
  );

  const allLanguages = useMemo(
    () => Array.from(new Set(data?.movies?.flatMap((movie) => movie.languages || []) || [])).sort(),
    [data]
  );

  const filteredMovies = useMemo(() => {
    return cityMovies.filter((movie) => {
      if (selectedGenres.length > 0 && !movie.genres?.some((genre) => selectedGenres.includes(genre))) {
        return false;
      }
      if (selectedLanguages.length > 0 && !movie.languages?.some((language) => selectedLanguages.includes(language))) {
        return false;
      }
      return true;
    });
  }, [cityMovies, selectedGenres, selectedLanguages]);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleFilter = (value, setter, selectedValues) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  return (
    <div className="bms-movies-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Movies in {city?.name}</h1>
        <p>Browse movies currently playing in this city.</p>
      </div>

      <div className="bms-movies-layout">
        <aside className="bms-filter-panel">
          <div className="bms-filter-card">
            <h2>Filters</h2>
            <div className="bms-filter-group">
              <p className="bms-filter-title">Language</p>
              <div className="bms-filter-options">
                {allLanguages.map((language) => (
                  <button
                    key={language}
                    type="button"
                    className={`bms-filter-chip ${selectedLanguages.includes(language) ? 'active' : ''}`}
                    onClick={() => toggleFilter(language, setSelectedLanguages, selectedLanguages)}
                  >
                    {language}
                  </button>
                ))}
              </div>
            </div>

            <div className="bms-filter-group">
              <p className="bms-filter-title">Genres</p>
              <div className="bms-filter-options">
                {allGenres.map((genre) => (
                  <button
                    key={genre}
                    type="button"
                    className={`bms-filter-chip ${selectedGenres.includes(genre) ? 'active' : ''}`}
                    onClick={() => toggleFilter(genre, setSelectedGenres, selectedGenres)}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            <div className="bms-filter-actions">
              <button
                type="button"
                className="bms-clear-btn"
                onClick={() => {
                  setSelectedGenres([]);
                  setSelectedLanguages([]);
                }}
              >
                Clear All Filters
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile filter bottom-sheet */}
        <div className={`bms-filter-sheet ${mobileFiltersOpen ? 'open' : ''}`}>
          <div className="bms-filter-sheet-backdrop" onClick={() => setMobileFiltersOpen(false)} />
          <div className="bms-filter-sheet-panel">
            <div className="bms-filter-sheet-header">
              <h3>Filters</h3>
              <button type="button" className="bms-clear-btn" onClick={() => { setSelectedGenres([]); setSelectedLanguages([]); }}>
                Clear
              </button>
            </div>

            <div className="bms-filter-sheet-body">
              <div className="bms-filter-group">
                <p className="bms-filter-title">Language</p>
                <div className="bms-filter-options">
                  {allLanguages.map((language) => (
                    <button
                      key={language}
                      type="button"
                      className={`bms-filter-chip ${selectedLanguages.includes(language) ? 'active' : ''}`}
                      onClick={() => toggleFilter(language, setSelectedLanguages, selectedLanguages)}
                    >
                      {language}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bms-filter-group">
                <p className="bms-filter-title">Genres</p>
                <div className="bms-filter-options">
                  {allGenres.map((genre) => (
                    <button
                      key={genre}
                      type="button"
                      className={`bms-filter-chip ${selectedGenres.includes(genre) ? 'active' : ''}`}
                      onClick={() => toggleFilter(genre, setSelectedGenres, selectedGenres)}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bms-filter-sheet-footer">
              <button type="button" className="bms-clear-btn" onClick={() => { setSelectedGenres([]); setSelectedLanguages([]); }}>Reset</button>
              <button type="button" className="bms-book-tickets-btn" onClick={() => setMobileFiltersOpen(false)}>Apply</button>
            </div>
          </div>
        </div>

        <section className="bms-movie-grid-section">
          <div className="bms-filter-summary">
            <div>
              <p className="bms-filter-summary-label">Showing {filteredMovies.length} titles</p>
              <p className="bms-filter-summary-text">{selectedGenres.length || selectedLanguages.length ? 'Filtered results' : 'All available movies'}</p>
            </div>
          </div>

          <div className="bms-movie-grid">
            {filteredMovies.map((movie) => (
              <Link key={movie.id} to={`/movie/${movie.id}`} className="bms-movie-card">
                <img src={movie.images?.poster?.medium || movie.posterUrl} alt={movie.title} />
                <div className="bms-movie-card-body">
                  <h2>{movie.title}</h2>
                  <p>{movie.genres?.join(', ')}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      {/* Mobile open filters button */}
      <button className="bms-open-filters-btn" onClick={() => setMobileFiltersOpen(true)}>Filters</button>
    </div>
  );
};

export default Movies;
