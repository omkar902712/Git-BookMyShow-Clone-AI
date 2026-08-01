import React, { useState } from 'react';
import TheaterCard from '../../components/TheaterCard/TheaterCard';

const cinemasData = [
  {
    id: 1,
    name: "INOX Megaplex Phoenix Mall of the Millennium Wakad",
    cancellation: "Cancellation available",
    showtimes: [
      { time: "02:15 PM", isFastFilling: false },
      { time: "05:15 PM", isFastFilling: false },
      { time: "08:15 PM", isFastFilling: false, format: "ENG" },
      { time: "11:15 PM", isFastFilling: false }
    ]
  },
  {
    id: 2,
    name: "Cinepolis: Seasons Mall, Pune",
    cancellation: "Non-cancellable",
    showtimes: [
      { time: "01:30 PM", isFastFilling: true },
      { time: "04:45 PM", isFastFilling: false }
    ]
  }
];

const datesData = [
  { day: "THU", date: "30", month: "JUL" },
  { day: "FRI", date: "31", month: "JUL" },
  { day: "SAT", date: "01", month: "AUG" },
  { day: "SUN", date: "02", month: "AUG" },
  { day: "MON", date: "03", month: "AUG" },
  { day: "TUE", date: "04", month: "AUG" },
  { day: "WED", date: "05", month: "AUG" }
];

export default function ShowTimesPage() {
  const [selectedDate, setSelectedDate] = useState("30");

  return (
    <div className="bg-light min-vh-100">
      {/* Header Title Section */}
      <div className="bg-white border-bottom py-3 px-4">
        <h2 className="fw-bold mb-2">Dhamaal 4 - (Hindi)</h2>
        <div className="d-flex gap-2">
          <span className="badge border text-dark fw-normal rounded-pill">Movie runtime: 2h 23m</span>
          <span className="badge border text-dark fw-normal rounded-pill">UA13+</span>
          <span className="badge border text-dark fw-normal rounded-pill">Adventure</span>
          <span className="badge border text-dark fw-normal rounded-pill">Comedy</span>
        </div>
      </div>

      {/* Calendar Date Bar */}
      <div className="bg-white border-bottom py-2 px-4 d-flex gap-2 overflow-auto">
        {datesData.map((d) => (
          <button
            key={d.date}
            onClick={() => setSelectedDate(d.date)}
            className={`btn px-3 py-1 text-center rounded-3 ${
              selectedDate === d.date ? "btn-danger text-white fw-bold" : "btn-light border"
            }`}
          >
            <div className="small">{d.day}</div>
            <div className="fs-5 fw-bold">{d.date}</div>
            <div className="small">{d.month}</div>
          </button>
        ))}
      </div>

      {/* Filter Options Bar */}
      <div className="bg-white border-bottom py-2 px-4 d-flex gap-2 flex-wrap align-items-center">
        <button className="btn btn-sm btn-outline-secondary">Hindi - 2D</button>
        <button className="btn btn-sm btn-outline-secondary">Price Range</button>
        <button className="btn btn-sm btn-outline-secondary">Preferred Time</button>

        <div className="ms-auto d-flex gap-3 small">
          <span className="text-success">● AVAILABLE</span>
          <span className="text-warning">● FAST FILLING</span>
        </div>
      </div>

      {/* Theater Listing */}
      <div className="container mt-4 pb-5">
        {cinemasData.map((cinema) => (
          <TheaterCard key={cinema.id} cinema={cinema} />
        ))}
      </div>
    </div>
  );
}