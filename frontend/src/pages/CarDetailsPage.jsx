import React, { useState, useMemo, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './CarDetailsPage.css';

const ZapIcon = () => (
    <svg className="cd-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.2em', height: '1.2em', display: 'inline-block', verticalAlign: 'middle' }}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);

const FuelIcon = () => (
    <svg className="cd-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.2em', height: '1.2em', display: 'inline-block', verticalAlign: 'middle' }}>
        <line x1="3" x2="15" y1="22" y2="22" />
        <line x1="4" x2="14" y1="9" y2="9" />
        <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
        <path d="M14 13h2a3 3 0 0 1 3 3v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L20 6" />
    </svg>
);

const GearIcon = () => (
    <svg className="cd-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.2em', height: '1.2em', display: 'inline-block', verticalAlign: 'middle' }}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
    </svg>
);

const MapPinIcon = () => (
    <svg className="cd-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.2em', height: '1.2em', display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

const CalendarIcon = () => (
    <svg className="cd-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.2em', height: '1.2em', display: 'inline-block', verticalAlign: 'middle' }}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
);

const CarIcon = ({ className = 'cd-svg-icon', style = {} }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M9 17h6" />
        <path d="M5 12h14" />
    </svg>
);

const CheckIcon = ({ style = {} }) => (
    <svg className="cd-success-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.1em', height: '1.1em', display: 'inline-block', verticalAlign: 'middle', marginRight: '6px', ...style }}>
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const CrossIcon = ({ style = {} }) => (
    <svg className="cd-error-cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1.1em', height: '1.1em', display: 'inline-block', verticalAlign: 'middle', marginRight: '6px', ...style }}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

const API = 'http://127.0.0.1:8001/api';

const SPECS = [
    { icon: <FuelIcon />, label: 'Fuel Type',    key: 'fuel_type' },
    { icon: <GearIcon />,  label: 'Transmission', key: 'transmission' },
    { icon: <MapPinIcon />, label: 'Location',     key: 'location' },
    { icon: <CalendarIcon />, label: 'Year',         key: 'year' },
];

function fuelIcon(type) {
    const t = (type || '').toLowerCase();
    if (t.includes('electric')) return <ZapIcon />;
    return <FuelIcon />;
}

function diffDays(a, b) {
    if (!a || !b) return 0;
    const ms = new Date(b) - new Date(a);
    return ms > 0 ? Math.ceil(ms / 86400000) : 0;
}

export default function CarDetailsPage({ car, onBack, onOpenLogin }) {
    const { token } = useContext(AuthContext);
    const [pickupDate,  setPickupDate]  = useState('');
    const [returnDate,  setReturnDate]  = useState('');
    const [bookingDone, setBookingDone] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingError, setBookingError] = useState('');

    const days  = useMemo(() => diffDays(pickupDate, returnDate), [pickupDate, returnDate]);
    const total = useMemo(() => (days * (car?.price_per_day || 0)).toFixed(2), [days, car]);

    const isAvailable = car?.status === 'available';

    const todayStr = new Date().toISOString().split('T')[0];

    const handleBooking = async () => {
        // If not logged in, show login modal
        if (!token) {
            if (onOpenLogin) onOpenLogin();
            return;
        }

        setBookingLoading(true);
        setBookingError('');
            try {
            await axios.post(`${API}/bookings`, {
                car_id: car.id,
                pickup_date: pickupDate,
                return_date: returnDate,
                total_price: parseFloat(total),
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookingDone(true);
        } catch (err) {
            const msg = err.response?.data?.message || 'Booking failed. Please try again.';
            setBookingError(msg);
        }
        setBookingLoading(false);
    };

    if (!car) {
        return (
            <div className="cd-page">
                <div className="cd-not-found">
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                        <CarIcon style={{ width: '48px', height: '48px', opacity: 0.6 }} />
                    </div>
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

                        {/* Error message */}
                        {bookingError && (
                            <div className="cd-error-msg" style={{ display: 'flex', alignItems: 'center' }}>
                                <CrossIcon /> {bookingError}
                            </div>
                        )}

                        {/* Book button */}
                        {bookingDone ? (
                            <div className="cd-success-msg" style={{ display: 'flex', alignItems: 'center' }}>
                                <CheckIcon /> Booking request sent! We'll contact you shortly.
                            </div>
                        ) : (
                            <button
                                className={`cd-cta-btn ${!isAvailable || !days || bookingLoading ? 'cd-cta-disabled' : ''}`}
                                disabled={!isAvailable || !days || bookingLoading}
                                onClick={handleBooking}
                            >
                                {bookingLoading
                                    ? 'Booking...'
                                    : !isAvailable
                                        ? 'Currently Unavailable'
                                        : !days
                                            ? 'Select dates to book'
                                            : 'Book Now →'}
                            </button>
                        )}


                        <p className="cd-cta-note" style={{ display: 'flex', alignItems: 'center' }}>
                            {isAvailable
                                ? <><CheckIcon style={{ marginRight: '4px' }} /> No credit card required to reserve</>
                                : 'This vehicle is currently rented — check back soon'}
                        </p>

                        {/* Features list */}
                        <ul className="cd-features-list" style={{ listStyle: 'none', paddingLeft: 0 }}>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}><CheckIcon style={{ color: '#10b981' }} /> Free cancellation up to 48h</li>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}><CheckIcon style={{ color: '#10b981' }} /> Full insurance included</li>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}><CheckIcon style={{ color: '#10b981' }} /> 24/7 roadside assistance</li>
                        </ul>
                    </div>
                </aside>

            </div>
        </div>
    );
}
