import React from 'react';
import './Crew.css';

const Crew = () => {
  const crewMembers = [
    { id: 'crew_1', name: 'Neeraj Shah', role: 'Director' },
    { id: 'crew_2', name: 'Meera Patel', role: 'Producer' },
    { id: 'crew_3', name: 'Sahil Desai', role: 'Cinematographer' },
  ];

  return (
    <div className="bms-crew-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Crew</h1>
        <p>Discover the team behind the productions.</p>
      </div>

      <div className="bms-crew-grid">
        {crewMembers.map((crew) => (
          <div key={crew.id} className="bms-crew-card">
            <h2>{crew.name}</h2>
            <p>{crew.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Crew;
