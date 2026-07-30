import React, { useContext } from 'react';
import { BmsContext } from '../../context/BmsContext';
import './Footer.css';

const Footer = () => {
	const { selectedCity } = useContext(BmsContext);
	const cityName = selectedCity?.name || 'your city';

	const moviesNowShowing = ['Spider-Man: Brand New Day', 'The Odyssey', 'Dhamaka 4', 'Jan Neta', 'Bhootam Bhayyam', 'Jana Nayagan', 'Ek Hota Malin', 'Evil Dead Burn', 'Tera Yaar Hoon Main', 'The India Story'];
	const upcomingMovies = ['Upcoming Movies Today', 'Upcoming Movies Tomorrow', 'Upcoming Movies This Weekend'];
	const genres = ['Drama Movies', 'Comedy Movies', 'Action Movies', 'Thriller Movies', 'Adventure Movies', 'Romantic Movies', 'Horror Movies', 'Family Movies', 'Fantasy Movies', 'Mystery Movies'];
	const languages = ['Movies in English', 'Movies in Hindi', 'Movies in Marathi', 'Movies in Tamil', 'Movies in Telugu', 'Movies in Kannada', 'Movies in Malayalam', 'Movies in Japanese', 'Movies in Sindhi', 'Movies in Bengali'];

	return (
		<footer className="bms-footer">
			<div className="bms-footer-cta">
				<div>
					<p className="bms-footer-cta-label">List your Show</p>
					<h2 className="bms-footer-cta-title">Got a show, event, activity or a great experience?</h2>
					<p className="bms-footer-cta-copy">Partner with us & get listed on BookMyShow.</p>
				</div>
				<button type="button" className="bms-footer-cta-button">Contact today!</button>
			</div>

			<div className="bms-footer-info-cards">
				<div className="bms-footer-info-card">
					<span className="bms-footer-info-icon">🕑</span>
					<p className="bms-footer-info-title">24/7 CUSTOMER CARE</p>
				</div>
				<div className="bms-footer-info-card">
					<span className="bms-footer-info-icon">🎫</span>
					<p className="bms-footer-info-title">RESEND BOOKING CONFIRMATION</p>
				</div>
				<div className="bms-footer-info-card">
					<span className="bms-footer-info-icon">✉️</span>
					<p className="bms-footer-info-title">SUBSCRIBE TO THE NEWSLETTER</p>
				</div>
			</div>

			<div className="bms-footer-links">
				<div className="bms-footer-link-group">
					<div className="bms-footer-link-heading">MOVIES NOW SHOWING IN {cityName.toUpperCase()}</div>
					<div className="bms-footer-link-row">
						{moviesNowShowing.map((movie) => (
							<span key={movie} className="bms-footer-chip">{movie}</span>
						))}
					</div>
				</div>

				<div className="bms-footer-link-group">
					<div className="bms-footer-link-heading">UPCOMING MOVIES PER WEEK</div>
					<div className="bms-footer-link-row">
						{upcomingMovies.map((item) => (
							<span key={item} className="bms-footer-chip">{item}</span>
						))}
					</div>
				</div>

				<div className="bms-footer-link-group">
					<div className="bms-footer-link-heading">MOVIES BY GENRE</div>
					<div className="bms-footer-link-row">
						{genres.map((genre) => (
							<span key={genre} className="bms-footer-chip">{genre}</span>
						))}
					</div>
				</div>

				<div className="bms-footer-link-group">
					<div className="bms-footer-link-heading">MOVIES BY LANGUAGE</div>
					<div className="bms-footer-link-row">
						{languages.map((language) => (
							<span key={language} className="bms-footer-chip">{language}</span>
						))}
					</div>
				</div>
			</div>

			<div className="bms-footer-bottom">
				<p>© {new Date().getFullYear()} bookmyshow-clone. All rights reserved.</p>
			</div>
		</footer>
	);
};

export default Footer;
