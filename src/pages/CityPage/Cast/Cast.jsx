import React from 'react';
import './Cast.css';

const Cast = () => {
  const castList = [
    { id: 'cast_1', name: 'Amit Kumar', role: 'Lead Actor' },
    { id: 'cast_2', name: 'Neha Singh', role: 'Lead Actress' },
    { id: 'cast_3', name: 'Rajesh Mehta', role: 'Supporting Actor' },
  ];

  return (
    <div className="bms-cast-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Cast</h1>
        <p>Meet the actors and stars featured in the latest releases.</p>
      </div>

      <div className="bms-cast-grid">
        {castList.map((cast) => (
          <div key={cast.id} className="bms-cast-card">
            <h2>{cast.name}</h2>
            <p>{cast.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cast;
