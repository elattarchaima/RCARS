import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import axios from 'axios';
import './App.css';
import FeaturedVehicles from './components/ui/FeaturedVehicles';
import EarnSection from './components/ui/EarnSection';
import ReviewsSection from './components/ui/ReviewsSection';
import FooterSection from './components/ui/FooterSection';
import SearchBar from './components/ui/SearchBar';
import CarsPage from './pages/CarsPage';
import CarDetailsPage from './pages/CarDetailsPage';
import DashboardPage from './pages/DashboardPage';
import LoginModal from './components/ui/LoginModal';
import RegisterModal from './components/ui/RegisterModal';
import LogoIntro from './components/ui/LogoIntro';


function App() {
  const { user, token, logout } = useContext(AuthContext);
  const [textReveal, setTextReveal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [view, setView] = useState('home'); // 'home' | 'cars' | 'car-details' | 'dashboard'
  const [searchCriteria, setSearchCriteria] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (introComplete) {
      setTextReveal(true);
    }
  }, [introComplete]);

  const handleIntroComplete = () => {
    setIntroComplete(true);
    setTextReveal(true);
  };

  // Auth-gate: if user logs out while on dashboard, go home
  useEffect(() => {
    if (!token && view === 'dashboard') {
      setView('home');
    }
  }, [token]);

  const handleLogout = async () => {
    try {
      if (token) {
        await axios.post('http://127.0.0.1:8001/api/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      setView('home');
    }
  };

  return (
    <div className="app-wrapper">
      {!introComplete && <LogoIntro onComplete={handleIntroComplete} />}

      {/* 1. BACKGROUND VIDEO: Hidden on dashboard */}
      {view !== 'dashboard' && (
        <div className="video-background-container">
          <video autoPlay loop muted playsInline className="bg-video">
            <source src="/hero-car.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay-dark"></div>
        </div>
      )}


      {/* 2. FIXED NAVBAR: Hidden on dashboard, login, or register modals */}
      {view !== 'dashboard' && !showLogin && !showRegister && (
        <nav className={`custom-navbar fixed-top strict-fade ${textReveal ? 'visible' : ''}`}>
          <div className="nav-container px-4 px-md-5">
            <div className="nav-logo">
              <a href="/">
                <img src="/logo.png" alt="RCARS" className="logo-img" onError={(e) => { e.target.style.display='none'; }} />
                <span className="logo-text">RCARS</span>
              </a>
            </div>
            <ul className="nav-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setView('home'); }} className={view === 'home' ? 'active' : ''}>Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setView('cars'); setSearchCriteria(null); }} className={view === 'cars' ? 'active' : ''}>Cars</a></li>
              {token && <li><a href="#" onClick={(e) => { e.preventDefault(); setView('dashboard'); }} className={view === 'dashboard' ? 'active' : ''}>Dashboard</a></li>}
              <li><a href="#why-choose-us">Why choose us</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
            <div className="nav-action" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {token ? (
                <>
                  <span className="user-welcome-text" style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', fontWeight: '500' }}>
                    {user?.name}
                  </span>
                  <button className="book-now-btn" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <button className="book-now-btn" onClick={() => setShowLogin(true)}>Login</button>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* 3. SCROLLABLE CONTENT */}
      <div className="scrollable-content-layer">
        {showLogin && (
          <LoginModal
            onClose={() => setShowLogin(false)}
            onOpenRegister={() => {
              setShowLogin(false);
              setShowRegister(true);
            }}
          />
        )}

        {showRegister && (
          <RegisterModal
            onClose={() => setShowRegister(false)}
            onOpenLogin={() => {
              setShowRegister(false);
              setShowLogin(true);
            }}
          />
        )}

        {view === 'dashboard' ? (
          <DashboardPage onBack={() => setView('home')} />
        ) : view === 'cars' ? (
          <CarsPage 
            onBack={() => setView('home')} 
            searchCriteria={searchCriteria} 
            onCarClick={(car) => { setSelectedCar(car); setView('car-details'); }}
          />
        ) : view === 'car-details' ? (
          <CarDetailsPage 
            car={selectedCar} 
            onBack={() => setView('cars')} 
            onOpenLogin={() => setShowLogin(true)}
          />
        ) : (
          <>
            {/* SECTION 1: Hero */}
            <section className="hero-full-view d-flex align-items-center justify-content-center">
              <div className={`text-center strict-fade ${textReveal ? 'visible' : ''} px-3`}>
                <h1 className="hero-title mb-3">
                  Find, rent, and unleash extraordinary power
                </h1>
                <p className="hero-desc mb-5">
                  Choose from a curated collection of premium vehicles
                </p>

                {/* 2. Hna fin ghadi n-3aytou l-SearchBar.jsx j-dida */}
                <SearchBar 
                  onOpenLogin={() => setShowLogin(true)} 
                  onSearch={(criteria) => {
                    setSearchCriteria(criteria);
                    setView('cars');
                  }}
                />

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

            <EarnSection onNavigateCars={() => { setView('cars'); setSearchCriteria(null); }} />
            <ReviewsSection id="reviews" />
            <FooterSection />
          </>
        )}



      </div>
    </div>
  );
}

export default App;