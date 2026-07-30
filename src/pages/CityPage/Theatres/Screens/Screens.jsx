import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './Screens.css';

const Screens = () => {
  const { cityId, theatreId } = useParams();
  const screenList = [
    { id: 'screen_1', name: 'Screen 1' },
    { id: 'screen_2', name: 'Screen 2' },
    { id: 'screen_3', name: 'Screen 3' },
  ];

  return (
    <div className="bms-screens-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Screens</h1>
        <p>Select a screen to view shows and seat availability.</p>
      </div>

      <div className="bms-screen-list">
        {screenList.map((screen) => (
          <Link
            key={screen.id}
            to={`/city/${cityId}/theatres/${theatreId}/screens/${screen.id}/shows`}
            className="bms-screen-card"
          >
            <h2>{screen.name}</h2>
            <p>Good sound, comfortable seating.</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Screens;
