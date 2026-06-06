import React, { useState, useMemo } from 'react';
import './CarDetailsPage.css';

const SPECS = [
    { icon: '⛽', label: 'Fuel Type',    key: 'fuel_type' },
    { icon: '⚙',  label: 'Transmission', key: 'transmission' },
    { icon: '📍', label: 'Location',     key: 'location' },
    { icon: '📅', label: 'Year',         key: 'year' },
];

function fuelIcon(type) {
    const t = (type || '').toLowerCase();
    if (t.includes('electric')) return '⚡';
    if (t.includes('diesel'))   return '🛢';
    return '⛽';
}

function diffDays(a, b) {
    if (!a || !b) return 0;
    const ms = new Date(b) - new Date(a);
    return ms > 0 ? Math.ceil(ms / 86400000) : 0;
}

export default function CarDetailsPage({ car, onBack }) {
    const [pickupDate,  setPickupDate]  = useState('');
    const [returnDate,  setReturnDate]  = useState('');
    const [bookingDone, setBookingDone] = useState(false);

    const days  = useMemo(() => diffDays(pickupDate, returnDate), [pickupDate, returnDate]);
    const total = useMemo(() => (days * (car?.price_per_day || 0)).toFixed(2), [days, car]);

    const isAvailable = car?.status === 'available';

    const todayStr = new Date().toISOString().split('T')[0];

    if (!car) {
        return (
            <div className="cd-page">
                <div className="cd-not-found">
                    <span>🚗</span>
                    <h2>Car not found</h2>
                    <button onClick={onBack}>Back to fleet</button>
                </div>
            </div>
        );
    }

    return (
        <div className="cd-page">

            {/* ── Breadcrumb ── */}
            <div className="cd-breadcrumb-bar">
                <div className="cd-breadcrumb-inner">
                    <button className="cd-back-btn" onClick={onBack}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"/>
                            <polyline points="12 19 5 12 12 5"/>
                        </svg>
                        Back to all cars
                    </button>

                    <span className={`cd-status-pill ${isAvailable ? 'cd-pill-available' : 'cd-pill-rented'}`}>
                        <span className="cd-pill-dot" />
                        {isAvailable ? 'Available' : 'Currently Rented'}
                    </span>
                </div>
            </div>

            {/* ── Main Layout ── */}
            <div className="cd-layout">

                {/* ══ LEFT: Info column ══ */}
                <div className="cd-info-col">

                    {/* Hero image */}
                    <div className="cd-hero-img-wrap">
                        {car.image_url
                            ? <img src={car.image_url} alt={`${car.brand} ${car.model}`} className="cd-hero-img" />
                            : (
                                <div className="cd-img-placeholder">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                                        <rect x="1" y="3" width="15" height="13" rx="2"/>
                                        <path d="M16 8h3l3 3v4h-6V8z"/>
                                        <circle cx="5.5" cy="18.5" r="2.5"/>
                                        <circle cx="18.5" cy="18.5" r="2.5"/>
                                    </svg>
                                    <p>No image available</p>
                                </div>
                            )
                        }
                        {/* Gold corner glow */}
                        <div className="cd-img-glow" />
                    </div>

                    {/* Title block */}
                    <div className="cd-title-block">
                        <div className="cd-title-top">
                            <div>
                                <p className="cd-brand-tag">{car.brand}</p>
                                <h1 className="cd-car-title">{car.model}</h1>
                            </div>
                            <div className="cd-price-badge">
                                <span className="cd-badge-price">${car.price_per_day}</span>
                                <span className="cd-badge-unit">/ day</span>
                            </div>
                        </div>
                        <p className="cd-year-label">{car.year} · Luxury Vehicle</p>
                    </div>

                    {/* Specs row */}
                    <div className="cd-specs-row">
                        {SPECS.map(s => (
                            <div className="cd-spec-cell" key={s.key}>
                                <span className="cd-spec-icon">
                                    {s.key === 'fuel_type' ? fuelIcon(car[s.key]) : s.icon}
                                </span>
                                <span className="cd-spec-label">{s.label}</span>
                                <span className="cd-spec-value">{car[s.key] ?? '—'}</span>
                            </div>
                        ))}
                    </div>

                    {/* Description */}
                    <div className="cd-desc-block">
                        <h3 className="cd-section-title">About this car</h3>
                        <p className="cd-desc-text">
                            {car.description || 'No description provided for this vehicle.'}
                        </p>
                    </div>
                </div>

                {/* ══ RIGHT: Booking card ══ */}
                <aside className="cd-booking-aside">
                    <div className="cd-booking-card">

                        {/* Price header */}
                        <div className="cd-booking-header">
                            <div className="cd-booking-price-wrap">
                                <span className="cd-booking-price">${car.price_per_day}</span>
                                <span className="cd-booking-per"> / day</span>
                            </div>
                            <p className="cd-booking-sub">Reserve your luxury experience</p>
                        </div>

                        <div className="cd-booking-divider" />

                        {/* Date inputs */}
                        <div className="cd-date-row">
                            <div className="cd-date-group">
                                <label htmlFor="pickup">Pickup Date</label>
                                <input
                                    id="pickup"
                                    type="date"
                                    className="cd-date-input"
                                    min={todayStr}
                                    value={pickupDate}
                                    onChange={e => setPickupDate(e.target.value)}
                                />
                            </div>
                            <div className="cd-date-group">
                                <label htmlFor="returndate">Return Date</label>
                                <input
                                    id="returndate"
                                    type="date"
                                    className="cd-date-input"
                                    min={pickupDate || todayStr}
                                    value={returnDate}
                                    onChange={e => setReturnDate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Total row */}
                        {days > 0 && (
                            <div className="cd-total-row">
                                <span className="cd-total-label">{days} day{days > 1 ? 's' : ''} × ${car.price_per_day}</span>
                                <span className="cd-total-price">${total}</span>
                            </div>
                        )}

                        {/* Book button */}
                        {bookingDone ? (
                            <div className="cd-success-msg">
                                <span>✓</span> Booking request sent! We'll contact you shortly.
                            </div>
                        ) : (
                            <button
                                className={`cd-cta-btn ${!isAvailable || !days ? 'cd-cta-disabled' : ''}`}
                                disabled={!isAvailable || !days}
                                onClick={() => setBookingDone(true)}
                            >
                                {!isAvailable ? 'Currently Unavailable' : !days ? 'Select dates to book' : 'Book Now →'}
                            </button>
                        )}

                        <p className="cd-cta-note">
                            {isAvailable
                                ? '✓ No credit card required to reserve'
                                : 'This vehicle is currently rented — check back soon'}
                        </p>

                        {/* Features list */}
                        <ul className="cd-features-list">
                            <li><span>✓</span> Free cancellation up to 48h</li>
                            <li><span>✓</span> Full insurance included</li>
                            <li><span>✓</span> 24/7 roadside assistance</li>
                        </ul>
                    </div>
                </aside>

            </div>
        </div>
    );
}
