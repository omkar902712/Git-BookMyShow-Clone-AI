import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BmsContext } from '../../../context/BmsContext';
import './Theatres.css';

const Theatres = () => {
  const { cityId } = useParams();
  const { data } = useContext(BmsContext);
  const theatres = data?.theatres?.filter((t) => t.cityId === cityId) || [];

  return (
    <div className="bms-theatres-page min-h-screen bg-gray-100 pb-16">
      <div className="bms-section-header">
        <h1>Theatres in {data?.cities?.find((city) => city.id === cityId)?.name}</h1>
        <p>Explore screens and showtimes available in your selected city.</p>
      </div>

      <div className="bms-theatre-list">
        {theatres.map((theatre) => (
          <Link
            key={theatre.id}
            to={`/city/${cityId}/theatres/${theatre.id}/screens`}
            className="bms-theatre-card"
          >
            <h2>{theatre.name}</h2>
            <p>{theatre.chain}</p>
            <span>{theatre.totalScreens} screens</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Theatres;
