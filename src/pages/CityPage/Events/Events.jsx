import React from 'react';
import './Events.css';

const Events = () => {
  const events = [
    { id: 'evt_1', title: 'Movie Premiere', desc: 'Early access premiere with fan meet.', date: 'Aug 24' },
    { id: 'evt_2', title: 'Retro Screenings', desc: 'Classic films on the big screen.', date: 'Aug 28' },
    { id: 'evt_3', title: 'Kids Fiesta', desc: 'Fun activities and family shows.', date: 'Sep 3' },
  ];

  return (
    <div className="bms-events-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Events</h1>
        <p>Special screenings and experiences available in this city.</p>
      </div>

      <div className="bms-events-grid">
        {events.map((event) => (
          <div key={event.id} className="bms-events-card">
            <div className="bms-events-meta">
              <span>{event.date}</span>
            </div>
            <h2>{event.title}</h2>
            <p>{event.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
