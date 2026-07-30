import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BmsProvider } from './context/BmsContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Page Views (Matching folder structure)
import HomePage from './pages/HomePage/HomePage';
import MovieDetailPage from './pages/MovieDetailsPage/MovieDetailsPage';
import ShowsPage from './pages/ShowsPage/ShowsPage';
import SeatBookingPage from './pages/SeatBookingPage/SeatBookingPage';
import BookingSummaryPage from './pages/BookingSummaryPage/BookingSummaryPage';
import CityPage from './pages/CityPage/CityPage';
import CityMoviesPage from './pages/CityPage/Movies/Movies';
import CityTheatresPage from './pages/CityPage/Theatres/Theatres';
import CityScreensPage from './pages/CityPage/Theatres/Screens/Screens';
import CityShowtimesPage from './pages/CityPage/Theatres/Screens/Showtimes';
import CityFoodPage from './pages/CityPage/Food/Food';
import CityEventsPage from './pages/CityPage/Events/Events';

function App() {
  return (
    <BmsProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100 flex flex-col font-sans antialiased">
          {/* Header stays persistent across all routes */}
          <Navbar />

          {/* Dynamic Page Routing */}
          <main className="flex-grow">
            <Routes>
              {/* 1. Home Page */}
              <Route path="/" element={<HomePage />} />

              {/* 2. City pages */}
              <Route path="/city/:cityId" element={<CityPage />} />
              <Route path="/city/:cityId/movies" element={<CityMoviesPage />} />
              <Route path="/city/:cityId/theatres" element={<CityTheatresPage />} />
              <Route path="/city/:cityId/theatres/:theatreId/screens" element={<CityScreensPage />} />
              <Route path="/city/:cityId/theatres/:theatreId/screens/:screenId/shows" element={<CityShowtimesPage />} />
              <Route path="/city/:cityId/food" element={<CityFoodPage />} />
              <Route path="/city/:cityId/events" element={<CityEventsPage />} />

              {/* 3. Dynamic Movie Details Page */}
              <Route path="/movie/:movieId" element={<MovieDetailPage />} />

              {/* 4. Cinema Listing & Showtimes Page */}
              <Route path="/shows/:movieId" element={<ShowsPage />} />

              {/* 5. Interactive Seat Booking Layout */}
              <Route path="/booking/:showId" element={<SeatBookingPage />} />

              {/* 6. Booking Summary & Checkout */}
              <Route path="/summary" element={<BookingSummaryPage />} />

              {/* Fallback redirect for invalid URLs */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </BmsProvider>
  );
}

export default App;