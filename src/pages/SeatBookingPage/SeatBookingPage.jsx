import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BmsContext } from "../../context/BmsContext";

function SeatBookingPage() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { data } = useContext(BmsContext);

  const show = data?.shows?.find((s) => s.id === showId);
  const movie = data?.movies?.find((m) => m.id === show?.movieId);
  const theatre = data?.theatres?.find((t) => t.id === show?.theatreId);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const ticketPrice = show?.price || 250;

  // Mock seat layout (5 rows x 8 seats)
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const seatNumbers = [1, 2, 3, 4, 5, 6, 7, 8];

  const toggleSeat = (seatCode) => {
    if (selectedSeats.includes(seatCode)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatCode));
    } else {
      setSelectedSeats([...selectedSeats, seatCode]);
    }
  };

  const handleBooking = () => {
    const booking = {
      movie,
      theatre,
      show,
      seats: selectedSeats,
      total: selectedSeats.length * ticketPrice
    };
    navigate('/summary', { state: booking });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      {/* Top Header */}
      <div className="bg-slate-800 p-4 border-b border-slate-700">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">{movie?.title || 'Seat Selection'}</h1>
            <p className="text-xs text-gray-400">{theatre?.name} | {show?.startTime || '02:30 PM'}</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-xs bg-slate-700 px-3 py-1.5 rounded">
            Cancel
          </button>
        </div>
      </div>

      {/* Screen & Seat Grid */}
      <div className="max-w-2xl mx-auto px-4 mt-8 flex flex-col items-center">
        {/* Cinema Screen Banner */}
        <div className="w-full bg-cyan-500/20 text-cyan-300 text-center text-xs py-1.5 rounded-t-xl mb-10 border-t-2 border-cyan-400 shadow-lg">
          SCREEN THIS WAY
        </div>

        {/* Seat Matrix */}
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row} className="flex items-center gap-3">
              <span className="w-4 text-xs font-bold text-gray-500">{row}</span>
              <div className="flex gap-2">
                {seatNumbers.map((num) => {
                  const seatCode = `${row}${num}`;
                  const isSelected = selectedSeats.includes(seatCode);

                  return (
                    <button
                      key={seatCode}
                      onClick={() => toggleSeat(seatCode)}
                      className={`w-8 h-8 rounded text-xs font-semibold transition ${
                        isSelected
                          ? 'bg-[#F84464] text-white shadow-md'
                          : 'bg-slate-800 hover:bg-slate-700 text-green-400 border border-green-500/40'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Sticky Payment Bar */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-slate-800 border-t border-slate-700 p-4 shadow-2xl">
          <div className="max-w-2xl mx-auto flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-400">Seats: <span className="text-white font-bold">{selectedSeats.join(', ')}</span></p>
              <p className="text-lg font-bold text-emerald-400">Total: ₹{selectedSeats.length * ticketPrice}</p>
            </div>
            <button
              onClick={handleBooking}
              className="bg-[#F84464] hover:bg-[#d83350] text-white font-bold px-6 py-2.5 rounded-lg transition"
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SeatBookingPage;