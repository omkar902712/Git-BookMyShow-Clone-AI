import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BmsContext } from '../../context/BmsContext';
import './SeatBookingPage.css';

const SeatBookingPage = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { data } = useContext(BmsContext);

  // Quick state for ticket quantity and selected seats
  const [ticketCount, setTicketCount] = useState(2);
  const [selectedTime, setSelectedTime] = useState('05:15 PM');
  const [selectedSeats, setSelectedSeats] = useState(['E09', 'E10']);

  // Available times array matching the header
  const timeSlots = [
    { time: '02:15 PM', status: 'available' },
    { time: '05:15 PM', status: 'active' },
    { time: '08:15 PM', status: 'available' },
    { time: '11:15 PM', status: 'available' },
  ];

  // Layout Structure Definition
  const seatLayout = [
    {
      category: 'PRIME ROWS',
      price: 270,
      rows: [
        {
          rowLabel: 'A',
          left: [1, 2, 3, 4],
          right: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], bestsellers: [3, 12, 13],
          sold: [7, 8, 9, 10, 11, 14, 15, 16, 17]
        },

        {
          rowLabel: 'B',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [9, 10],
          sold: [5, 6, 7, 8, 11, 12, 13, 14, 15]
        },

        {
          rowLabel: 'C',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [],
          sold: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
        },

        {
          rowLabel: 'D',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [],
          sold: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
        },

        {
          rowLabel: 'E',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [9, 10],
          sold: [5, 6, 7, 8, 11, 12, 13, 14]
        },

        {
          rowLabel: 'F',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [9],
          sold: [5, 6, 7, 8, 10, 11, 12, 13, 14, 15]
        },

        {
          rowLabel: 'G',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [],
          sold: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
        },

        {
          rowLabel: 'H',
          left: [1, 2, 3, 4],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [],
          sold: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
        },
      ]
    },
    {
      category: 'CLASSIC PLUS ROWS',
      price: 230,
      rows: [
        {
          rowLabel: 'I',
          left: [],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers:
            [6, 8, 9, 10, 11],
          sold: [5, 7, 12, 13, 14, 15]
        },

        {
          rowLabel: 'J',
          left: [],
          right: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], bestsellers: [9, 10, 11],
          sold: [5, 6, 7, 8, 12, 13, 14, 15]
        },
      ]
    }
  ];

  const handleSeatClick = (seatId, isSold) => {
    if (isSold) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    // Basic price estimation based on selected counts
    return selectedSeats.length * 270;
  };

  const handleProceedToSummary = () => {
    const summaryData = {
      movie: {
        title: 'Dhamaal 4',
        posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80'
      },
      theatre: {
        name: 'INOX Megaplex Phoenix Mall of the Millennium Wakad'
      },
      show: {
        showTime: selectedTime,
        format: '2D',
        language: 'Hindi'
      },
      seats: selectedSeats,
      total: calculateTotal(),
      selectedSeats,
      totalAmount: calculateTotal()
    };

    localStorage.setItem('bms_booking_summary', JSON.stringify(summaryData));
    navigate('/summary', { state: summaryData });
  };

  return (
    <div className="bms-seat-layout-page">
      {/* 1. Header Bar */}
      <header className="bms-seat-header">
        <div className="bms-header-left">
          <button className="bms-back-btn" onClick={() => navigate(-1)}>‹</button>
          <div className="bms-title-info">
            <h2>Dhamaal 4 - Hindi</h2>
            <p>INOX Megaplex Phoenix Mall of the Millennium Wakad | Thu, 30 July, 2026 | {selectedTime}</p>
          </div>
        </div>
        <div className="bms-header-right">
          <button className="bms-tickets-edit-btn">
            ✏️ {selectedSeats.length || ticketCount} Tickets
          </button>
        </div>
      </header>

      {/* 2. Showtime Selector Pills Bar */}
      <div className="bms-timeslot-bar">
        {timeSlots.map((slot, index) => (
          <button
            key={index}
            className={`bms-time-pill ${selectedTime === slot.time ? 'active' : ''}`}
            onClick={() => setSelectedTime(slot.time)}
          >
            {slot.time}
          </button>
        ))}
      </div>

      {/* 3. Main Interactive Seat Canvas */}
      <main className="bms-seat-canvas">
        {seatLayout.map((tier, tierIdx) => (
          <div key={tierIdx} className="bms-tier-section">
            <div className="bms-tier-header">
              ₹{tier.price} {tier.category}
            </div>

            {tier.rows.map((row) => (
              <div key={row.rowLabel} className="bms-seat-row">
                <span className="bms-row-label">{row.rowLabel}</span>

                {/* Left Block */}
                {row.left.length > 0 && (
                  <div className="bms-seat-block">
                    {row.left.map((num) => {
                      const seatId = `${row.rowLabel}${num < 10 ? '0' + num : num}`;
                      const isSold = row.sold?.includes(num);
                      const isBestseller = row.bestsellers?.includes(num);
                      const isSelected = selectedSeats.includes(seatId);

                      return (
                        <button
                          key={seatId}
                          disabled={isSold}
                          onClick={() => handleSeatClick(seatId, isSold)}
                          className={`bms-seat ${isSold ? 'sold' : isSelected ? 'selected' : isBestseller ? 'bestseller' : 'available'
                            }`}
                        >
                          {num < 10 ? `0${num}` : num}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Right / Center Block */}
                <div className="bms-seat-block">
                  {row.right.map((num) => {
                    const seatId = `${row.rowLabel}${num < 10 ? '0' + num : num}`;
                    const isSold = row.sold?.includes(num);
                    const isBestseller = row.bestsellers?.includes(num);
                    const isSelected = selectedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        disabled={isSold}
                        onClick={() => handleSeatClick(seatId, isSold)}
                        className={`bms-seat ${isSold ? 'sold' : isSelected ? 'selected' : isBestseller ? 'bestseller' : 'available'
                          }`}
                      >
                        {num < 10 ? `0${num}` : num}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Zoom Controls Overlay */}
        {/* <div className="bms-zoom-widget">
          <div className="bms-zoom-tooltip">The layout can be zoomed in/out</div>
          <div className="bms-zoom-btns">
            <button className="bms-zoom-btn">🔍+</button>
            <button className="bms-zoom-btn">🔍-</button>
          </div>
        </div> */}
      </main>

      {/* 4. Legend Bar */}
      <footer className="bms-seat-legend">
        <div className="bms-legend-item">
          <span className="bms-legend-box available"></span> Available
        </div>
        <div className="bms-legend-item">
          <span className="bms-legend-box sold"></span> Sold
        </div>
        <div className="bms-legend-item">
          <span className="bms-legend-box bestseller"></span> Bestseller ℹ️
        </div>
        <div className="bms-legend-item">
          <span className="bms-legend-box selected"></span> Selected
        </div>
      </footer>

      {/* 5. Checkout Footer Bar */}
      {selectedSeats.length > 0 && (
        <div className="bms-pay-footer">
          <div className="bms-pay-info">
            <span className="bms-bank-badge">🔴</span>
            <span>Enjoy B1G1 Ticket Free!* with Bandhan Bank Legacy Debit Cards</span>
          </div>
          <button
            className="bms-pay-btn"
            onClick={handleProceedToSummary}
          >
            Pay ₹{calculateTotal()}
          </button>
        </div>
      )}
    </div>
  );
};

export default SeatBookingPage;