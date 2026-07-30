import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BmsContext } from "../../context/BmsContext";

function ShowsPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { data, selectedCity } = useContext(BmsContext);

  const movie = data?.movies?.find((m) => m.id === movieId);
  
  // Find theatres in selected city
  const cityTheatres = data?.theatres?.filter((t) => t.cityId === selectedCity?.id) || [];
  
  // Filter shows matching this movie and selected city's theatres
  const movieShows = data?.shows?.filter(
    (show) => show.movieId === movieId && cityTheatres.some((t) => t.id === show.theatreId)
  ) || [];

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      {/* Title Header */}
      <div className="bg-slate-800 text-white py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">{movie?.title || 'Movie Showtimes'}</h1>
          <p className="text-xs text-gray-300 mt-1">
            {selectedCity?.name} | {movie?.languages?.join(', ')}
          </p>
        </div>
      </div>

      {/* Theatre & Showtime Listings */}
      <div className="max-w-7xl mx-auto px-4 mt-8 space-y-6">
        {cityTheatres.length === 0 ? (
          <div className="bg-white p-8 text-center rounded-lg shadow text-gray-600">
            No theatres found in {selectedCity?.name}.
          </div>
        ) : (
          cityTheatres.map((theatre) => {
            const theatreShows = movieShows.filter((s) => s.theatreId === theatre.id);
            if (theatreShows.length === 0) return null;

            return (
              <div key={theatre.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-rose-500 font-bold">❤️</span>
                  <h2 className="font-bold text-gray-800 text-lg">{theatre.name}</h2>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{theatre.address}</p>

                {/* Showtimes Grid */}
                <div className="flex flex-wrap gap-4 mt-4">
                  {theatreShows.map((show) => (
                    <button
                      key={show.id}
                      onClick={() => navigate(`/booking/${show.id}`)}
                      className="border border-green-600 hover:bg-green-600 hover:text-white text-green-700 px-4 py-2 rounded-lg text-xs font-bold transition flex flex-col items-center"
                    >
                      <span>{show.startTime || '02:30 PM'}</span>
                      <span className="text-[9px] font-normal uppercase opacity-80">{show.format || '4K DOLBY'}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default ShowsPage;