import React from 'react';
import { useNavigate } from 'react-router-dom';

function TheaterCard({ theatre, shows }) {
  const navigate = useNavigate();

  // Don't render anything if there are no available showtimes for this theatre
  if (!shows || shows.length === 0) return null;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      {/* Theatre Header */}
      <div className="flex items-center gap-2">
        <span className="text-rose-500 font-bold cursor-pointer">❤️</span>
        <h2 className="font-bold text-gray-800 text-lg">{theatre.name}</h2>
      </div>
      <p className="text-xs text-gray-500 mt-0.5">{theatre.address}</p>

      {/* Showtimes Grid */}
      <div className="flex flex-wrap gap-4 mt-4">
        {shows.map((show) => (
          <button
            key={show.id}
            onClick={() => navigate(`/booking/${show.id}`)}
            className="border border-green-600 hover:bg-green-600 hover:text-white text-green-700 px-4 py-2 rounded-lg text-xs font-bold transition flex flex-col items-center focus:outline-none"
          >
            <span>{show.startTime || '02:30 PM'}</span>
            <span className="text-[9px] font-normal uppercase opacity-80">
              {show.format || '4K DOLBY'}
            </span>
          </button>
        ))}
      </div>
    </div> 
  );
}

export default TheaterCard;