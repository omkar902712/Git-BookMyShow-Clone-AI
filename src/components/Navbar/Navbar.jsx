import React, { useContext, useEffect, useRef, useState } from 'react';
import { BmsContext } from '../../context/BmsContext';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

function Navbar() {
  const {
    data,
    selectedCity,
    setSelectedCity,
    searchTerm = '',
    setSearchTerm = () => {},
    user,
    loginUser,
    logout,
  } = useContext(BmsContext);
  const [cityPanelOpen, setCityPanelOpen] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const cityButtonRef = useRef(null);
  const cityPanelRef = useRef(null);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setCityPanelOpen(false);
    setCitySearch('');
  };

  // Called on successful Google Login
  const handleSuccess = (credentialResponse) => {
    const userInfo = jwtDecode(credentialResponse.credential);
    console.log("Logged in user:", userInfo);
    loginUser(userInfo);
  };

  // Called when user clicks Log Out
  const handleLogout = () => {
    googleLogout();
    logout();
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        cityPanelOpen &&
        cityPanelRef.current &&
        !cityPanelRef.current.contains(event.target) &&
        cityButtonRef.current &&
        !cityButtonRef.current.contains(event.target)
      ) {
        setCityPanelOpen(false);
      }
    };

    if (cityPanelOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [cityPanelOpen]);

  return (
    <header className="w-full bms-navbar-header text-white">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Search */}
        <div className="flex items-center gap-6 flex-1">
          <div className="flex items-center cursor-pointer select-none">
            <span className="text-2xl bms-brand-text text-white">
              <Link to="/" onClick={() => setSelectedCity(null)}>
                <h3>Book My Show - Clone</h3>
              </Link>
            </span>
          </div>

          {/* Search Box */}
          <div className="hidden md:flex items-center bms-search-box px-3 py-1.5 w-full max-w-md">
            <svg
              className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
              className="bms-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Right: Location & Google Auth / Profile */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative flex items-center">
            <button
              type="button"
              ref={cityButtonRef}
              className="bms-city-button"
              onClick={() => setCityPanelOpen((prev) => !prev)}
            >
              <span className="text-xs text-gray-300 mr-1.5 hidden sm:inline">Location:</span>
              <span>{selectedCity?.name || 'Select City'}</span>
              <span className={`bms-city-chevron ${cityPanelOpen ? 'open' : ''}`} />
            </button>
          </div>

          {/* Google Login / User Profile Display */}
          {!user ? (
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => console.log('Login Failed')}
            />
          ) : (
            <div className="flex items-center gap-2">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt="User Profile"
                  referrerPolicy="no-referrer"
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '9999px',
                    border: '1px solid #ffffff',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '9999px',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    lineHeight: 1,
                  }}
                >
                  {user.name?.charAt(0)}
                </div>
              )}

              <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {user.name}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-primary bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition ml-1"
              >
                Log Out
              </button>
            </div>
          )}
        </div>

        {/* City Selection Panel */}
        {cityPanelOpen && (
          <div className="bms-city-overlay">
            <div className="bms-city-panel-full" ref={cityPanelRef}>
              <div className="bms-city-panel-header">
                <div>
                  <h2>Select Your City</h2>
                  <p>Pick a metro city to view theatres and shows around you.</p>
                </div>
                <button
                  type="button"
                  className="bms-city-panel-close"
                  onClick={() => setCityPanelOpen(false)}
                >
                  ×
                </button>
              </div>

              <div className="bms-city-list-title">Metro Cities</div>
              <div className="bms-city-grid">
                {(
                  data?.cities
                    ?.filter((city) => city.isPopular)
                    .filter((city) => city.name.toLowerCase().includes(citySearch.toLowerCase()))
                    .map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        className="bms-city-grid-item"
                        onClick={() => handleCitySelect(city)}
                      >
                        <span className="bms-city-grid-icon">🏙️</span>
                        {city.name}
                      </button>
                    ))
                ) || []}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sub-Navigation Strip */}
      <div className="bms-subnav text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex justify-between items-center overflow-x-auto">
          <div className="flex items-center space-x-6 font-medium">
            <a href="#movies" className="bms-subnav-link">Movies</a>
            <a href="#stream" className="bms-subnav-link">Stream</a>
            <a href="#events" className="bms-subnav-link">Events</a>
            <a href="#plays" className="bms-subnav-link">Plays</a>
            <a href="#sports" className="bms-subnav-link">Sports</a>
            <a href="#activities" className="bms-subnav-link">Activities</a>
          </div>

          <div className="hidden lg:flex items-center space-x-5 text-gray-400">
            <a href="#listyourshow" className="bms-subnav-link">ListYourShow</a>
            <a href="#corporates" className="bms-subnav-link">Corporates</a>
            <a href="#offers" className="bms-subnav-link">Offers</a>
            <a href="#giftcards" className="bms-subnav-link">Gift Cards</a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;