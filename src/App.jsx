import React, { useContext, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { BmsProvider, BmsContext } from './context/BmsContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Page Views (Existing)
import HomePage from './pages/HomePage/HomePage';
import MovieDetailPage from './pages/MovieDetailsPage/MovieDetailsPage';
import SeatBookingPage from './pages/SeatBookingPage/SeatBookingPage';
import BookingSummaryPage from './pages/BookingSummaryPage/BookingSummaryPage';
import CityPage from './pages/CityPage/CityPage';
import CityMoviesPage from './pages/CityPage/Movies/Movies';
import CityTheatresPage from './pages/CityPage/Theatres/Theatres';
import CityScreensPage from './pages/CityPage/Theatres/Screens/Screens';
import CityShowtimesPage from './pages/CityPage/Theatres/Screens/Showtimes';
import CityFoodPage from './pages/CityPage/Food/Food';
import CityEventsPage from './pages/CityPage/Events/Events';

// Page Views (Newly Added)
import ShowsPage from './pages/ShowsPage/ShowsPage';
import ShowTimesPage from './pages/ShowTimesPage/ShowTimesPage';
import BuyTicketsPage from './pages/BuyTicketsPage/BuyTicketsPage';
import Payment from './components/Payment/Payment';

function RequireAuth({ children }) {
  const { user } = useContext(BmsContext);
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      alert('Please login before accessing this page.');
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}

function App() {
  return (
    <BmsProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100 flex flex-col font-sans antialiased">
          {/* Persistent Navigation Header */}
          <Navbar />

          {/* Routing Configuration */}
          <main className="flex-grow">
            <div className="container">
              <Routes>
              {/* 1. Home Page */}
              <Route path="/" element={<HomePage />} />

              {/* 2. City-Specific Pages */}
              <Route path="/city/:cityId" element={<CityPage />} />
              <Route path="/city/:cityId/movies" element={<CityMoviesPage />} />
              <Route path="/city/:cityId/theatres" element={<CityTheatresPage />} />
              <Route path="/city/:cityId/theatres/:theatreId/screens" element={<CityScreensPage />} />
              <Route path="/city/:cityId/theatres/:theatreId/screens/:screenId/shows" element={<CityShowtimesPage />} />
              <Route path="/city/:cityId/food" element={<CityFoodPage />} />
              <Route path="/city/:cityId/events" element={<CityEventsPage />} />

              {/* 3. Movie Details Routes */}
              <Route path="/movie/:movieId" element={<MovieDetailPage />} />
              <Route path="/movie/:id" element={<MovieDetailPage />} />

              {/* 4. Ticket Booking & Showtimes Routes */}
              <Route path="/shows/:movieId" element={<RequireAuth><ShowsPage /></RequireAuth>} />
              <Route path="/buytickets/:movieId" element={<RequireAuth><BuyTicketsPage /></RequireAuth>} />
              <Route path="/buytickets/:id" element={<RequireAuth><BuyTicketsPage /></RequireAuth>} />

              {/* 5. Seat Booking Layout */}
              <Route path="/booking/:showId" element={<RequireAuth><SeatBookingPage /></RequireAuth>} />

              {/* 6. Booking Summary & Checkout */}
              <Route path="/summary" element={<BookingSummaryPage />} />

              {/* 7. Payment Page */}
              <Route path="/payment" element={<Payment />} />


              {/* Fallback redirect for invalid URLs */}
              <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </BmsProvider>
  );
}

export default App;