import React, { createContext, useState, useEffect } from 'react';
import { buildCompleteBmsDataset } from '../data/generateDbJson';

// 1. Create the Context object
export const BmsContext = createContext();

// 2. Create the Provider Component
export const BmsProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Generate all records in browser memory when the app mounts
    const fullDataset = buildCompleteBmsDataset();
    setData(fullDataset);

    // Do not preselect a city on first load; user should choose their city manually.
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

  const loginUser = (userInfo) => {
    setUser(userInfo);
  };

  const logout = () => {
    setUser(null);
  };

  // 3. Share data & state functions across the entire app
  return (
    <BmsContext.Provider
      value={{
        data,              // Contains: cities, movies, theatres, shows, events, reviews, etc.
        selectedCity,      // Currently active city object (e.g., { id: 'city_1', name: 'Mumbai' })
        setSelectedCity,   // Function to update active city when selected in Navbar
        searchTerm,        // Shared search input value for Home and Navbar
        setSearchTerm,     // Update shared search term from Navbar or Home filters
        user,              // Currently logged in Google user info
        loginUser,         // Set authenticated user after Google login
        logout,            // Clear authentication state on logout
      }}
    >
      {children}
    </BmsContext.Provider>
  );
};