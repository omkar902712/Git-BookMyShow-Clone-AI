import React, { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './CityPage.css';

const CityPage = () => {
  const { cityId } = useParams();
  const { data } = useContext(BmsContext);
  const city = data?.cities?.find((c) => c.id === cityId);

  return (
    <div className="bms-city-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-city-hero">
        <h1>{city?.name || 'Select a City'}</h1>
        <p>Explore theatres, movies, events and food options in this metro.</p>
      </div>

      <div className="bms-city-links">
        <Link to={`/city/${cityId}/theatres`} className="bms-city-card">Theatres</Link>
        <Link to={`/city/${cityId}/movies`} className="bms-city-card">Movies</Link>
        <Link to={`/city/${cityId}/events`} className="bms-city-card">Events</Link>
        <Link to={`/city/${cityId}/food`} className="bms-city-card">Food</Link>
      </div>
    </div>
  );
};

export default CityPage;
