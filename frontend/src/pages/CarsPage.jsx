import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './CarsPage.css';

/* ── Skeleton card shown while loading ── */
const SkeletonCard = () => (
    <div className="cp-car-card cp-skeleton">
        <div className="cp-skeleton-img" />
        <div className="cp-card-body">
            <div className="cp-skeleton-line cp-sk-title" />
            <div className="cp-skeleton-line cp-sk-sub" />
            <div className="cp-skeleton-pills">
                <div className="cp-skeleton-line cp-sk-pill" />
                <div className="cp-skeleton-line cp-sk-pill" />
                <div className="cp-skeleton-line cp-sk-pill" />
            </div>
            <div className="cp-skeleton-line cp-sk-price" />
        </div>
    </div>
);

const ZapIcon = () => (
    <svg className="cp-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1em', height: '1em', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);

const FuelIcon = () => (
    <svg className="cp-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1em', height: '1em', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
        <line x1="3" x2="15" y1="22" y2="22" />
        <line x1="4" x2="14" y1="9" y2="9" />
        <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
        <path d="M14 13h2a3 3 0 0 1 3 3v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L20 6" />
    </svg>
);

const GearIcon = () => (
    <svg className="cp-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1em', height: '1em', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
    </svg>
);

const MapPinIcon = () => (
    <svg className="cp-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1em', height: '1em', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

const CalendarIcon = () => (
    <svg className="cp-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '1em', height: '1em', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
);

const CarIcon = ({ className = 'cp-svg-icon', style = {} }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M9 17h6" />
        <path d="M5 12h14" />
    </svg>
);

/* ── Single car card ── */
const CarCard = ({ car, onClick }) => {
    const isAvailable = car.status === 'available';

    const fuelIcon = (type) => {
        const t = (type || '').toLowerCase();
        if (t.includes('electric')) return <ZapIcon />;
        return <FuelIcon />;
    };

    return (
        <div className="cp-car-card" onClick={onClick}>
            {/* Image */}
            <div className="cp-card-img-wrap">
                {car.image_url ? (
                    <img src={car.image_url} alt={`${car.brand} ${car.model}`} className="cp-card-img" />
                ) : (
                    <div className="cp-card-img-placeholder">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="1" y="3" width="15" height="13" rx="2"/>
                            <path d="M16 8h3l3 3v4h-6V8z"/>
                            <circle cx="5.5" cy="18.5" r="2.5"/>
                            <circle cx="18.5" cy="18.5" r="2.5"/>
                        </svg>
                    </div>
                )}
                {/* Status badge */}
                <span className={`cp-status-badge ${isAvailable ? 'cp-available' : 'cp-unavailable'}`}>
                    <span className="cp-badge-dot" />
                    {isAvailable ? 'Available' : 'Rented'}
                </span>
                {/* Price overlay */}
                <span className="cp-price-overlay">${car.price_per_day}/day</span>
            </div>

            {/* Body */}
            <div className="cp-card-body">
                <div className="cp-card-title-row">
                    <div>
                        <h3 className="cp-car-name">{car.brand} {car.model}</h3>
                        <p className="cp-car-year">{car.year}</p>
                    </div>
                </div>

                {/* Specs pills */}
                <div className="cp-specs">
                    <span className="cp-spec-pill">
                        {fuelIcon(car.fuel_type)}
                        {car.fuel_type}
                    </span>
                    <span className="cp-spec-pill">
                        <GearIcon />
                        {car.transmission}
                    </span>
                </div>

                {car.description && (
                    <p className="cp-car-desc">{car.description}</p>
                )}

                {/* CTA */}
                <button
                    className={`cp-book-btn ${!isAvailable ? 'cp-book-btn-disabled' : ''}`}
                    disabled={!isAvailable}
                >
                    {isAvailable ? (
                        <>
                            Book Now
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </>
                    ) : 'Not Available'}
                </button>
            </div>
        </div>
    );
};

/* ── Main Page ── */
function CarsPage({ onBack, searchCriteria = null, onCarClick }) {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Set initial search value to the selected location, if any
    const [search, setSearch] = useState(searchCriteria?.location || '');
    const [pickupDate, setPickupDate] = useState(searchCriteria?.pickupDate || '');
    const [returnDate, setReturnDate] = useState(searchCriteria?.returnDate || '');
    const [filters, setFilters] = useState({ fuel_type: '', transmission: '', status: '' });

    const fetchCars = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const params = { 
                search, 
                pickup_date: pickupDate,
                return_date: returnDate,
                ...filters 
            };
            // Remove empty params
            Object.keys(params).forEach(k => !params[k] && delete params[k]);
            const res = await axios.get('http://127.0.0.1:8001/api/cars', { params });
            setCars(res.data);
        } catch (err) {
            setError('Unable to load cars. Please check the server connection.');
            console.error('Cars fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [search, pickupDate, returnDate, filters]);

    useEffect(() => {
        const timer = setTimeout(fetchCars, 350); // debounce search
        return () => clearTimeout(timer);
    }, [fetchCars]);

    const handleFilterChange = (key, val) => {
        setFilters(prev => ({ ...prev, [key]: prev[key] === val ? '' : val }));
    };

    const clearAll = () => {
        setSearch('');
        setPickupDate('');
        setReturnDate('');
        setFilters({ fuel_type: '', transmission: '', status: '' });
    };

    const hasFilters = search || pickupDate || returnDate || filters.fuel_type || filters.transmission || filters.status;

    const formatDateTime = (dtStr) => {
        if (!dtStr) return '';
        try {
            return new Date(dtStr).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
        } catch (e) {
            return dtStr;
        }
    };

    return (
        <div className="cp-page">

            {/* ── Hero banner ── */}
            <div className="cp-hero">
                <div className="cp-hero-content">
                    <button className="cp-back-btn" onClick={onBack}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"/>
                            <polyline points="12 19 5 12 12 5"/>
                        </svg>
                        Back
                    </button>
                    <p className="cp-hero-tag">Our Fleet</p>
                    <h1 className="cp-hero-title">Available Cars</h1>
                    
                    {pickupDate && returnDate ? (
                        <div className="cp-search-summary-tag">
                            <span className="cp-summary-item" style={{ display: 'inline-flex', alignItems: 'center' }}><MapPinIcon /> {search ? search.toUpperCase() : 'ALL LOCATIONS'}</span>
                            <span className="cp-summary-dot">•</span>
                            <span className="cp-summary-item" style={{ display: 'inline-flex', alignItems: 'center' }}><CalendarIcon /> {formatDateTime(pickupDate)}</span>
                            <span className="cp-summary-dot">to</span>
                            <span className="cp-summary-item" style={{ display: 'inline-flex', alignItems: 'center' }}><CalendarIcon /> {formatDateTime(returnDate)}</span>
                        </div>
                    ) : (
                        <p className="cp-hero-sub">Browse our curated collection of premium vehicles</p>
                    )}
                </div>
                <div className="cp-hero-glow" />
            </div>

            {/* ── Search & Filters ── */}
            <div className="cp-controls">
                {/* Search */}
                <div className="cp-search-wrap">
                    <svg className="cp-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    <input
                        type="text"
                        className="cp-search-input"
                        placeholder="Search by make, model, or feature…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                        <button className="cp-search-clear" onClick={() => setSearch('')}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                        </button>
                    )}
                </div>

                {/* Filter chips */}
                <div className="cp-filter-chips">
                    {/* Fuel */}
                    {['Gasoline', 'Diesel', 'Electric', 'Hybrid'].map(f => (
                        <button
                            key={f}
                            className={`cp-chip ${filters.fuel_type === f ? 'cp-chip-active' : ''}`}
                            onClick={() => handleFilterChange('fuel_type', f)}
                        >{f}</button>
                    ))}
                    <div className="cp-chip-divider" />
                    {/* Transmission */}
                    {['Manual', 'Automatic'].map(t => (
                        <button
                            key={t}
                            className={`cp-chip ${filters.transmission === t ? 'cp-chip-active' : ''}`}
                            onClick={() => handleFilterChange('transmission', t)}
                        >{t}</button>
                    ))}
                    <div className="cp-chip-divider" />
                    {/* Status */}
                    <button
                        className={`cp-chip ${filters.status === 'available' ? 'cp-chip-active cp-chip-green' : ''}`}
                        onClick={() => handleFilterChange('status', 'available')}
                    >
                        Available Only
                    </button>
                    {hasFilters && (
                        <button className="cp-chip cp-chip-clear" onClick={clearAll}>
                            Clear all ×
                        </button>
                    )}
                </div>
            </div>

            {/* ── Results header ── */}
            <div className="cp-results-bar">
                <span className="cp-results-count">
                    {loading ? 'Loading…' : `Showing ${cars.length} car${cars.length !== 1 ? 's' : ''}`}
                </span>
            </div>

            {/* ── Grid ── */}
            <div className="cp-grid-wrap">
                {loading ? (
                    <div className="cp-grid">
                        {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : error ? (
                    <div className="cp-empty">
                        <div className="cp-empty-icon">⚠</div>
                        <h3>{error}</h3>
                        <button className="cp-retry-btn" onClick={fetchCars}>Retry</button>
                    </div>
                ) : cars.length === 0 ? (
                    <div className="cp-empty">
                        <div className="cp-empty-icon" style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                            <CarIcon style={{ width: '48px', height: '48px', opacity: 0.6 }} />
                        </div>
                        <h3>No cars found</h3>
                        <p>Try adjusting your search or filters</p>
                        {hasFilters && <button className="cp-retry-btn" onClick={clearAll}>Clear Filters</button>}
                    </div>
                ) : (
                    <div className="cp-grid">
                        {cars.map(car => <CarCard key={car.id} car={car} onClick={() => onCarClick && onCarClick(car)} />)}
                    </div>
                )}
            </div>

        </div>
    );
}

export default CarsPage;