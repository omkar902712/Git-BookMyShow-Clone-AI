import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BmsContext } from '../../../../context/BmsContext';
import './Showtimes.css';

const Showtimes = () => {
  const { cityId, theatreId, screenId } = useParams();
  const { data } = useContext(BmsContext);
  const theatre = data?.theatres?.find((t) => t.id === theatreId);

  const showTimes = [
    { id: 'show_1', time: '10:00 AM' },
    { id: 'show_2', time: '1:30 PM' },
    { id: 'show_3', time: '5:00 PM' },
    { id: 'show_4', time: '8:30 PM' },
  ];

  return (
    <div className="bms-showtimes-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Showtimes</h1>
        <p>{theatre ? `${theatre.name} • ${screenId}` : 'Choose a showtime for your screen.'}</p>
      </div>

      <div className="bms-showtime-list">
        {showTimes.map((show) => (
          <Link key={show.id} to={`/booking/${show.id}`} className="bms-showtime-card">
            <span>{show.time}</span>
            <p>Book seats for this show</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Showtimes;
