import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [textReveal, setTextReveal] = useState(false);

  useEffect(() => {
    // Trigger animations smooth melli t-7al l-page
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
            <li><a href="#">Category</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Why choose us</a></li>
            <li><a href="#">Reviews</a></li>
          </ul>
          <div className="nav-action">
            <button className="book-now-btn">Book Now</button>
          </div>
        </div>
      </nav>

      {/* 3. SCROLLABLE CONTENT */}
      <div className="scrollable-content-layer">

        {/* FIRST VIEW: Hero Content (Text & Search Bar) */}
        <section className="hero-full-view d-flex align-items-center justify-content-center">
          <div className={`text-center strict-fade ${textReveal ? 'visible' : ''} px-3`}>
            <h1 className="hero-title mb-3">
              Find, rent, and unleash extraordinary power
            </h1>
            <p className="hero-desc mb-5">
              Choose from a curated collection of premium vehicles
            </p>

            {/* White Pill Search Bar from Rentaca */}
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

        {/* SECOND VIEW: What happens when you scroll down (Like image_d71119.png) */}
        <section className="catalog-section-demo">
          <div className="container py-5 text-center text-white">
            <span className="text-uppercase tracking-wider text-muted small-title">The Future of Speed</span>
            <h2 className="section-main-title mt-2 mb-5">Specs & Available Cars</h2>

            {/* Demo grid showing stats like the video */}
            <div className="row g-4 justify-content-center stats-grid">
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>531 km/h</h3>
                  <p>TOP SPEED</p>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>1.9 sec</h3>
                  <p>0-100 KM/H</p>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <h3>2,000 hp</h3>
                  <p>HORSEPOWER</p>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default App;