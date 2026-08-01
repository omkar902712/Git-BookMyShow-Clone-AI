import React from 'react';
import './FilterBar.css';

function FilterBar({
  selectedDate,
  onSelectDate,
  selectedFormat = 'All',
  onSelectFormat,
  selectedTime = 'ALL',
  onSelectTime,
  selectedPrice = 'ALL',
  onSelectPrice,
  onResetFilters,
}) {
  // Generate next 7 days starting today
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      fullDate: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'TODAY' : d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
      dayNumber: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    };
  });

  const formats = ['All', '2D', '3D', 'IMAX 3D', '4DX'];

  const timeSlots = [
    { label: 'All Showtimes', value: 'ALL' },
    { label: 'Morning (12:00 AM - 12:00 PM)', value: 'MORNING' },
    { label: 'Afternoon (12:00 PM - 04:00 PM)', value: 'AFTERNOON' },
    { label: 'Evening (04:00 PM - 08:00 PM)', value: 'EVENING' },
    { label: 'Night (08:00 PM - 11:59 PM)', value: 'NIGHT' },
  ];

  const priceRanges = [
    { label: 'All Prices', value: 'ALL' },
    { label: '₹100 - ₹200', value: '100-200' },
    { label: '₹201 - ₹350', value: '201-350' },
    { label: 'Above ₹350', value: 'ABOVE-350' },
  ];

  return (
    <div className="filter-sidebar bg-white p-5 rounded-2xl border border-gray-200 shadow-xs sticky top-4">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
        <h3 className="text-base font-bold text-gray-900">Filters</h3>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            type="button"
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Date Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            Date
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-3 gap-2">
            {dates.map((item) => {
              const isSelected = selectedDate === item.fullDate;
              return (
                <button
                  key={item.fullDate}
                  type="button"
                  onClick={() => onSelectDate(item.fullDate)}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-xs cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-rose-600 text-white font-bold border-rose-600 shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-[9px] tracking-wider uppercase opacity-80">{item.dayName}</span>
                  <span className="text-sm font-extrabold my-0.5">{item.dayNumber}</span>
                  <span className="text-[9px] uppercase opacity-80">{item.month}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Format Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            Format
          </label>
          <div className="flex flex-wrap gap-2">
            {formats.map((fmt) => {
              const isSelected = selectedFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => onSelectFormat(fmt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {fmt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showtime Filter */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Showtime
          </label>
          <select
            value={selectedTime}
            onChange={(e) => onSelectTime(e.target.value)}
            className="w-full custom-select bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold py-2.5 px-3 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 cursor-pointer outline-none"
          >
            {timeSlots.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        {onSelectPrice && (
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Price Range
            </label>
            <select
              value={selectedPrice}
              onChange={(e) => onSelectPrice(e.target.value)}
              className="w-full custom-select bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold py-2.5 px-3 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 cursor-pointer outline-none"
            >
              {priceRanges.map((price) => (
                <option key={price.value} value={price.value}>
                  {price.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

export default FilterBar;