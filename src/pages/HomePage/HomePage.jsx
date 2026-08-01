import React, { useContext, useMemo, useState } from 'react';
import { BmsContext } from '../../context/BmsContext';
import MovieList from '../MovieList/MovieList';
import FilterBar from '../../components/FilterBar/FilterBar';
import './HomePage.css';

function HomePage() {
  const context = useContext(BmsContext) || {};
  const { data = {}, selectedCity = null, searchTerm = '', setSearchTerm = () => { } } = context;

  // Filter States
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [selectedTime, setSelectedTime] = useState('ALL');
  const [selectedPrice, setSelectedPrice] = useState('ALL');

  // Safe Context Collections
  const movies = data?.movies || [];
  const shows = data?.shows || [];
  const theatres = data?.theatres || [];
  const cities = data?.cities || [];

  // Determine whether the search term is a city name
  const matchedSearchCity = cities.find((city) => city.name.toLowerCase() === (searchTerm || '').toLowerCase().trim());
  const headerCityName = matchedSearchCity?.name || selectedCity?.name || 'All Cities';

  // Filter Logic: Search, City Context, Format, Time, and Price
  const filteredMovies = useMemo(() => {
    const query = (searchTerm || '').toLowerCase().trim();

    return movies.filter((movie) => {
      // 1. SEARCH MATCHING (Movie Title, Genre, or City Name match)
      const movieTitle = (movie?.title || movie?.name || '').toLowerCase();
      const movieGenre = (movie?.genre || '').toLowerCase();
      const currentCityName = (selectedCity?.name || '').toLowerCase();

      // Check if movie shows in a theatre matching the typed search query city
      const matchesCityInSearch = shows.some((show) => {
        if (String(show.movieId) !== String(movie.id)) return false;
        const theatre = theatres.find((t) => String(t.id) === String(show.theatreId));
        const city = cities.find((c) => String(c.id) === String(theatre?.cityId));
        return city?.name?.toLowerCase().includes(query);
      });

      const matchesSearch =
        !query ||
        movieTitle.includes(query) ||
        movieGenre.includes(query) ||
        currentCityName.includes(query) ||
        matchesCityInSearch;

      if (!matchesSearch) return false;

      // 2. CITY CONTEXT FILTER
      if (!query || !matchesCityInSearch) {
        if (selectedCity?.id) {
          const isMovieInSelectedCity = shows.some((show) => {
            if (String(show.movieId) !== String(movie.id)) return false;
            const theatre = theatres.find((t) => String(t.id) === String(show.theatreId));
            return String(theatre?.cityId) === String(selectedCity.id);
          });
          if (!isMovieInSelectedCity) return false;
        }
      }

      // Shows related strictly to this movie
      const movieShows = shows.filter((show) => String(show.movieId) === String(movie.id));

      // 3. FORMAT FILTER
      if (selectedFormat !== 'All') {
        const matchesFormat = movieShows.some((show) => show.format === selectedFormat);
        if (!matchesFormat) return false;
      }

      // 4. SHOWTIME FILTER
      if (selectedTime !== 'ALL') {
        const matchesTime = movieShows.some((show) => {
          if (!show.time) return true;
          const hour = parseInt(show.time.split(':')[0], 10);
          if (isNaN(hour)) return true;
          if (selectedTime === 'MORNING') return hour >= 0 && hour < 12;
          if (selectedTime === 'AFTERNOON') return hour >= 12 && hour < 16;
          if (selectedTime === 'EVENING') return hour >= 16 && hour < 20;
          if (selectedTime === 'NIGHT') return hour >= 20 && hour <= 23;
          return true;
        });
        if (!matchesTime) return false;
      }

      // 5. PRICE FILTER
      if (selectedPrice !== 'ALL') {
        const matchesPrice = movieShows.some((show) => {
          if (show.price == null) return true;
          const price = Number(show.price);
          if (selectedPrice === '100-200') return price >= 100 && price <= 200;
          if (selectedPrice === '201-350') return price > 200 && price <= 350;
          if (selectedPrice === 'ABOVE-350') return price > 350;
          return true;
        });
        if (!matchesPrice) return false;
      }

      return true;
    });
  }, [movies, shows, theatres, cities, selectedCity, searchTerm, selectedFormat, selectedTime, selectedPrice]);

  // Reset Filters Function
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedDate(today);
    setSelectedFormat('All');
    setSelectedTime('ALL');
    setSelectedPrice('ALL');
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">

        {/* Bootstrap-style Row / Tailwind 12-Column Grid */}
        <div className="grid grid-cols-12 gap-6">

          {/* Column 3: Left Sidebar (FilterBar) */}
          {/* <aside className="col-span-9 lg:col-span-3">
            <FilterBar
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              selectedFormat={selectedFormat}
              onSelectFormat={setSelectedFormat}
              selectedTime={selectedTime}
              onSelectTime={setSelectedTime}
              selectedPrice={selectedPrice}
              onSelectPrice={setSelectedPrice}
              onResetFilters={handleResetFilters}
            />
          </aside> */}

          {/* Column 9: Main Movie Section */}
          <main className="col-span-12 lg:col-span-9">
            {/* Control Header & Live Search Bar */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">              

              <div style={{ textAlign: "center" }}>
                <h1 className="text-xl font-bold text-gray-900">
                  Movies in {headerCityName}
                </h1>

                <p className="text-sm text-gray-500 mt-0.5">
                  Showing {filteredMovies.length} active titles
                </p>
              </div>

              {/* Dynamic Real-time Search Input */}
              {/* <div className="relative w-full md:w-80">
                <input type="text"
                  placeholder="Search movie, genre, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm text-gray-800 rounded-xl px-4 py-2.5 pl-9 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                />               
              </div> */}
            </div>

            {/* Movie Listing Grid / Fallback UI */}
            {filteredMovies.length > 0 ? (
              <MovieList movies={filteredMovies} />
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-xs">
                <p className="text-base font-semibold text-gray-700">
                  {searchTerm ? `No movies found matching "${searchTerm}"` : 'No movies found matching the selected filters.'}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 px-4 py-2 bg-rose-600 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
}

export default HomePage; 