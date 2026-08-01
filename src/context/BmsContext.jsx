import React, { createContext, useState, useEffect } from 'react';
import { buildCompleteBmsDataset } from '../data/generateDbJson';

// 1. Create the Context object
export const BmsContext = createContext();

// 2. Create the Provider Component
export const BmsProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Generate all records in browser memory when the app mounts
    const fullDataset = buildCompleteBmsDataset();
    setData(fullDataset);

    // Set a default city (e.g., Mumbai or the first popular city)
    if (fullDataset?.cities?.length > 0) {
      const defaultCity = fullDataset.cities.find((c) => c.isPopular) || fullDataset.cities[0];
      setSelectedCity(defaultCity);
    }
  }, []);

  // Show a loading screen while generating the dataset
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#F84464] mb-2">bookmyshow</h2>
          <p className="text-sm text-gray-400">Loading movies, theatres, and events...</p>
        </div>
      </div>
    );
  }

  // 3. Share data & state functions across the entire app
  return (
    <BmsContext.Provider
      value={{
        data,              // Contains: cities, movies, theatres, shows, events, reviews, etc.
        selectedCity,      // Currently active city object (e.g., { id: 'city_1', name: 'Mumbai' })
        setSelectedCity,   // Function to update active city when selected in Navbar
        searchTerm,        // Shared search input value for Home and Navbar
        setSearchTerm,     // Update shared search term from Navbar or Home filters
      }}
    >
      {children}
    </BmsContext.Provider>
  );
};