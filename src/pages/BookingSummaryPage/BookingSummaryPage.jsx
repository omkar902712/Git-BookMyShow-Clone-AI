import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingSummaryPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ padding: '2rem' }}>
        <h1>No Booking Found</h1>
        <p>No booking data available. Please book tickets first.</p>
        <button onClick={() => navigate('/')} className="mt-4 bg-[#F84464] text-white px-4 py-2 rounded">Go Home</button>
      </div>
    );
  }

  const { movie, theatre, show, seats, total } = state;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Booking Summary</h1>

      <div className="bg-white p-6 rounded shadow">
        <div className="flex gap-4">
          <img src={movie?.images?.poster?.small || movie?.posterUrl} alt={movie?.title} className="w-24 h-36 object-cover rounded" />
          <div>
            <h2 className="font-bold">{movie?.title}</h2>
            <p className="text-sm text-gray-600">{theatre?.name}</p>
            <p className="text-sm text-gray-600">{show?.showTime} • {show?.format} • {show?.language}</p>
          </div>
        </div>

        <div className="mt-4">
          <p><strong>Seats:</strong> {seats.join(', ')}</p>
          <p className="mt-2"><strong>Total:</strong> ₹{total}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button onClick={() => navigate('/')} className="bg-[#F84464] text-white px-4 py-2 rounded">Done</button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryPage;
