import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookingSummaryPage.css';

const BookingSummaryPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const bookingData = useMemo(() => {
    if (state) return state;
    if (typeof window !== 'undefined') {
      try {
        const savedSummary = JSON.parse(localStorage.getItem('bms_booking_summary') || 'null');
        if (savedSummary) return savedSummary;
      } catch (error) {
        console.error('Failed to parse booking summary:', error);
      }
    }

    return {
      movie: { title: 'Dhamaal 4', posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80' },
      theatre: { name: 'INOX Megaplex Phoenix Mall of the Millennium Wakad' },
      show: { showTime: '05:15 PM', format: '2D', language: 'Hindi' },
      seats: ['E09', 'E10'],
      total: 540,
      selectedSeats: ['E09', 'E10'],
      totalAmount: 540,
    };
  }, [state]);

  if (!bookingData) {
    return (
      <div style={{ padding: '2rem' }}>
        <h1>No Booking Found</h1>
        <p>No booking data available. Please book tickets first.</p>
        <button onClick={() => navigate('/')} className="mt-4" style={{ background: '#F84464', color: '#fff', padding: '8px 12px', borderRadius: 6 }}>Go Home</button>
      </div>
    );
  }

  const { movie, theatre, show, seats, total, selectedSeats, totalAmount } = bookingData || {};
  const displaySeats = seats || selectedSeats || [];
  const displayTotal = total ?? totalAmount ?? 0;

  return (
    <div className="bms-summary-page">
      <div style={{ marginBottom: 12 }}>
        <div className="bms-summary-flag">Booking confirmed</div>
        <h1 className="bms-summary-title">Booking Summary</h1>
      </div>

      <div className="bms-summary-card">
        <div className="bms-summary-hero">
          <div className="bms-hero-top">
            <div>
              <div style={{ fontSize: 12, opacity: 0.9, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Movie Ticket</div>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{movie?.title || 'Selected Movie'}</h2>
            </div>
            <div className="bms-hero-badge">{show?.showTime || 'Selected Time'}</div>
          </div>
        </div>

        <div className="bms-summary-body">
          <img src={movie?.images?.poster?.small || movie?.posterUrl} alt={movie?.title || 'Movie'} className="bms-summary-poster" />

          <div className="bms-summary-details">
            <div className="bms-detail-box">
              <div className="bms-detail-label">Theatre</div>
              <div className="bms-detail-value">{theatre?.name || 'Selected Theatre'}</div>
            </div>

            <div className="bms-detail-box">
              <div className="bms-detail-label">Show</div>
              <div className="bms-detail-value">{show?.format || '2D'} • {show?.language || 'Hindi'}</div>
            </div>

            <div className="bms-detail-box">
              <div className="bms-detail-label">Seats</div>
              <div className="bms-seats">{displaySeats.length ? displaySeats.join(', ') : 'No seats selected'}</div>
            </div>

            <div className="bms-detail-box bms-amount-row">
              <div>
                <div className="bms-detail-label">Amount paid</div>
                <div className="bms-amount">₹{displayTotal}</div>
              </div>

              <div>
                <button onClick={() => navigate('/payment')} className="bms-cta">Proceed to Payment</button>

                {/* <button className="bms-cta">Proceed to Payment</button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryPage;
