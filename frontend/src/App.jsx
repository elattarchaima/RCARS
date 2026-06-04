import React, { useState, useEffect } from 'react';
import './App.css';
import FeaturedVehicles from './components/ui/FeaturedVehicles';
import EarnSection from './components/ui/EarnSection';
import ReviewsSection from './components/ui/ReviewsSection';
import FooterSection from './components/ui/FooterSection';


function App() {
  const [textReveal, setTextReveal] = useState(false);

  useEffect(() => {
    setTextReveal(true);
  }, []);

  return (
    <div className="app-wrapper">

      {/* 1. BACKGROUND VIDEO: Stays fixed always */}
      <div className="video-background-container">
        <video autoPlay loop muted playsInline className="bg-video">
          <source src="/hero-car.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay-dark"></div>
      </div>

      {/* 2. FIXED NAVBAR */}
      <nav className={`custom-navbar fixed-top strict-fade ${textReveal ? 'visible' : ''}`}>
        <div className="nav-container px-4 px-md-5">
          <div className="nav-logo">
            <a href="/">
              <span className="logo-icon">≫</span>
              <span className="logo-text">NOVALEAF</span>
            </a>
          </div>
          <ul className="nav-links">
            <li><a href="#" className="active">Home</a></li>
            <li><a href="#">Browse Cars</a></li>
            <li><a href="#">Earn With Us</a></li>
            <li><a href="#why-choose-us">Why choose us</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>
          <div className="nav-action">
            <button className="book-now-btn">Book Now</button>
          </div>
        </div>
      </nav>

      {/* 3. SCROLLABLE CONTENT */}
      <div className="scrollable-content-layer">

        {/* SECTION 1: Hero */}
        <section className="hero-full-view d-flex align-items-center justify-content-center">
          <div className={`text-center strict-fade ${textReveal ? 'visible' : ''} px-3`}>
            <h1 className="hero-title mb-3">
              Find, rent, and unleash extraordinary power
            </h1>
            <p className="hero-desc mb-5">
              Choose from a curated collection of premium vehicles
            </p>
            <div className="search-bar-container mx-auto">
              <div className="search-field">
                <label>Location</label>
                <select defaultValue="">
                  <option value="" disabled hidden>Select location</option>
                  <option value="agadir">Agadir</option>
                  <option value="marrakech">Marrakech</option>
                  <option value="casablanca">Casablanca</option>
                </select>
              </div>
              <div className="search-divider"></div>
              <div className="search-field">
                <label>Date & Time</label>
                <input type="datetime-local" />
              </div>
              <div className="search-divider"></div>
              <div className="search-field">
                <label>Return</label>
                <input type="datetime-local" />
              </div>
              <button className="search-find-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search me-2" viewBox="0 0 16 16">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
                Find Cars
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: Fleet Stats */}
        <section className="catalog-section-demo" id="why-choose-us">
          <div className="container py-5 text-center text-white">
            <span className="text-uppercase tracking-wider text-muted small-title">
              Experience Excellence
            </span>
            <h2 className="section-main-title mt-2 mb-5">
              Our Fleet by the Numbers
            </h2>
            <div className="row g-4 justify-content-center stats-grid">
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>50+</h3>
                  <p>PREMIUM VEHICLES</p>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>100%</h3>
                  <p>LUXURY & COMFORT</p>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>24/7</h3>
                  <p>VIP ASSISTANCE</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeaturedVehicles />
        <EarnSection />
        <ReviewsSection id="reviews" />
        <FooterSection />

      </div>
    </div>
  );
}

export default App;