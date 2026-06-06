import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './DashboardPage.css';

const API = 'http://127.0.0.1:8001/api';

const SIDEBAR_ITEMS = [
    { id: 'overview',  icon: '📊', label: 'Dashboard' },
    { id: 'add-car',   icon: '➕', label: 'Add Car' },
    { id: 'my-cars',   icon: '🚗', label: 'Manage Cars' },
    { id: 'bookings',  icon: '📋', label: 'Manage Bookings' },
];

export default function DashboardPage({ onBack }) {
    const { user, token } = useContext(AuthContext);
    const [section, setSection] = useState('overview');
    const [stats, setStats]     = useState(null);
    const [myCars, setMyCars]   = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form state for Add Car
    const [carForm, setCarForm] = useState({
        brand: '', model: '', year: new Date().getFullYear(),
        price_per_day: '', fuel_type: 'Gasoline', transmission: 'Automatic',
        description: '', image_url: '', location: '',
    });
    const [formMsg, setFormMsg] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // Edit state
    const [editingCar, setEditingCar] = useState(null);

    const headers = { Authorization: `Bearer ${token}` };

    // ── Data fetching ──
    const fetchAll = async () => {
        setLoading(true);
        try {
            const [statsRes, carsRes, bookingsRes] = await Promise.all([
                axios.get(`${API}/dashboard/stats`, { headers }),
                axios.get(`${API}/dashboard/my-cars`, { headers }),
                axios.get(`${API}/bookings`, { headers }),
            ]);
            setStats(statsRes.data);
            setMyCars(carsRes.data);
            setBookings(bookingsRes.data);
        } catch (err) {
            console.error('Dashboard fetch error:', err);
        }
        setLoading(false);
    };

    useEffect(() => { fetchAll(); }, []);

    // ── Add Car ──
    const handleAddCar = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFormMsg(null);
        try {
            await axios.post(`${API}/cars`, carForm, { headers });
            setFormMsg({ type: 'success', text: 'Car listed successfully!' });
            setCarForm({
                brand: '', model: '', year: new Date().getFullYear(),
                price_per_day: '', fuel_type: 'Gasoline', transmission: 'Automatic',
                description: '', image_url: '', location: '',
            });
            fetchAll();
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to add car.';
            setFormMsg({ type: 'error', text: msg });
        }
        setSubmitting(false);
    };

    // ── Update Car ──
    const handleUpdateCar = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFormMsg(null);
        try {
            await axios.put(`${API}/cars/${editingCar.id}`, carForm, { headers });
            setFormMsg({ type: 'success', text: 'Car updated successfully!' });
            setEditingCar(null);
            setSection('my-cars');
            fetchAll();
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to update car.';
            setFormMsg({ type: 'error', text: msg });
        }
        setSubmitting(false);
    };

    // ── Delete Car ──
    const handleDeleteCar = async (id) => {
        if (!window.confirm('Are you sure you want to delete this car?')) return;
        try {
            await axios.delete(`${API}/cars/${id}`, { headers });
            fetchAll();
        } catch (err) {
            alert('Failed to delete car.');
        }
    };

    // ── Start editing ──
    const startEdit = (car) => {
        setEditingCar(car);
        setCarForm({
            brand: car.brand, model: car.model, year: car.year,
            price_per_day: car.price_per_day, fuel_type: car.fuel_type,
            transmission: car.transmission, description: car.description || '',
            image_url: car.image_url || '', location: car.location || '',
        });
        setFormMsg(null);
        setSection('add-car');
    };

    // ── Stat cards data ──
    const statCards = stats ? [
        { label: 'Total Cars',          value: stats.total_cars,         icon: '🚗', color: '#c9a84c' },
        { label: 'Total Bookings',      value: stats.total_bookings,     icon: '📋', color: '#60a5fa' },
        { label: 'Pending Bookings',    value: stats.pending_bookings,   icon: '⏳', color: '#fbbf24' },
        { label: 'Confirmed Bookings',  value: stats.confirmed_bookings, icon: '✅', color: '#4ade80' },
    ] : [];

    // ─────────────────────────────
    // RENDER SECTIONS
    // ─────────────────────────────

    const renderOverview = () => (
        <div className="db-overview">
            <div className="db-section-header">
                <h2 className="db-section-title">Dashboard</h2>
                <p className="db-section-sub">Monitor your fleet performance, bookings, and revenue.</p>
            </div>

            {/* Stat cards */}
            <div className="db-stat-grid">
                {statCards.map((s, i) => (
                    <div className="db-stat-card" key={i} style={{ '--accent': s.color }}>
                        <div className="db-stat-icon">{s.icon}</div>
                        <div className="db-stat-info">
                            <span className="db-stat-label">{s.label}</span>
                            <span className="db-stat-value">{s.value}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Two-column: Recent Bookings + Revenue */}
            <div className="db-overview-grid">
                <div className="db-card">
                    <h3 className="db-card-title">Recent Bookings</h3>
                    <p className="db-card-sub">Latest customer bookings</p>
                    {stats?.recent_bookings?.length > 0 ? (
                        <ul className="db-booking-list">
                            {stats.recent_bookings.map(b => (
                                <li key={b.id} className="db-booking-item">
                                    <div className="db-booking-car-dot" />
                                    <div className="db-booking-info">
                                        <span className="db-booking-name">{b.car?.brand} {b.car?.model}</span>
                                        <span className="db-booking-date">{b.pickup_date}</span>
                                    </div>
                                    <span className="db-booking-price">${b.total_price}</span>
                                    <span className={`db-booking-status db-status-${b.status}`}>{b.status}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="db-empty-text">No bookings yet.</p>
                    )}
                </div>

                <div className="db-card db-revenue-card">
                    <h3 className="db-card-title">Monthly Revenue</h3>
                    <p className="db-card-sub">Revenue from confirmed bookings</p>
                    <div className="db-revenue-amount">
                        <span className="db-revenue-dollar">$</span>
                        <span className="db-revenue-num">{stats?.revenue?.toLocaleString() || '0'}</span>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderAddCar = () => (
        <div className="db-add-car">
            <div className="db-section-header">
                <h2 className="db-section-title">{editingCar ? 'Edit Car' : 'Add New Car'}</h2>
                <p className="db-section-sub">{editingCar ? 'Update your vehicle listing.' : 'List a new vehicle on the platform.'}</p>
            </div>

            {formMsg && (
                <div className={`db-alert db-alert-${formMsg.type}`}>
                    {formMsg.type === 'success' ? '✓' : '✕'} {formMsg.text}
                </div>
            )}

            <form className="db-car-form" onSubmit={editingCar ? handleUpdateCar : handleAddCar}>
                <div className="db-form-row">
                    <div className="db-form-group">
                        <label>Brand <span>*</span></label>
                        <input type="text" placeholder="e.g. Mercedes-Benz" value={carForm.brand}
                            onChange={e => setCarForm({...carForm, brand: e.target.value})} required />
                    </div>
                    <div className="db-form-group">
                        <label>Model <span>*</span></label>
                        <input type="text" placeholder="e.g. AMG GT" value={carForm.model}
                            onChange={e => setCarForm({...carForm, model: e.target.value})} required />
                    </div>
                </div>

                <div className="db-form-row db-form-row-3">
                    <div className="db-form-group">
                        <label>Year <span>*</span></label>
                        <input type="number" min="1990" max="2030" value={carForm.year}
                            onChange={e => setCarForm({...carForm, year: e.target.value})} required />
                    </div>
                    <div className="db-form-group">
                        <label>Price / Day ($) <span>*</span></label>
                        <input type="number" step="0.01" min="1" placeholder="150.00" value={carForm.price_per_day}
                            onChange={e => setCarForm({...carForm, price_per_day: e.target.value})} required />
                    </div>
                    <div className="db-form-group">
                        <label>Location</label>
                        <input type="text" placeholder="e.g. Paris, France" value={carForm.location}
                            onChange={e => setCarForm({...carForm, location: e.target.value})} />
                    </div>
                </div>

                <div className="db-form-row">
                    <div className="db-form-group">
                        <label>Fuel Type <span>*</span></label>
                        <select value={carForm.fuel_type} onChange={e => setCarForm({...carForm, fuel_type: e.target.value})}>
                            <option>Gasoline</option>
                            <option>Diesel</option>
                            <option>Electric</option>
                            <option>Hybrid</option>
                        </select>
                    </div>
                    <div className="db-form-group">
                        <label>Transmission <span>*</span></label>
                        <select value={carForm.transmission} onChange={e => setCarForm({...carForm, transmission: e.target.value})}>
                            <option>Automatic</option>
                            <option>Manual</option>
                        </select>
                    </div>
                </div>

                <div className="db-form-group db-form-full">
                    <label>Image URL</label>
                    <input type="url" placeholder="https://images.unsplash.com/..." value={carForm.image_url}
                        onChange={e => setCarForm({...carForm, image_url: e.target.value})} />
                </div>

                <div className="db-form-group db-form-full">
                    <label>Description</label>
                    <textarea rows="4" placeholder="Describe your luxury vehicle..."
                        value={carForm.description}
                        onChange={e => setCarForm({...carForm, description: e.target.value})} />
                </div>

                <div className="db-form-actions">
                    {editingCar && (
                        <button type="button" className="db-btn-cancel"
                            onClick={() => { setEditingCar(null); setSection('my-cars'); setFormMsg(null); }}>
                            Cancel
                        </button>
                    )}
                    <button type="submit" className="db-btn-submit" disabled={submitting}>
                        {submitting ? 'Saving...' : editingCar ? 'Update Car' : 'List Car'}
                    </button>
                </div>
            </form>
        </div>
    );

    const renderMyCars = () => (
        <div className="db-my-cars">
            <div className="db-section-header">
                <h2 className="db-section-title">Manage Cars</h2>
                <p className="db-section-sub">View, edit, or remove your listed vehicles.</p>
            </div>

            {myCars.length === 0 ? (
                <div className="db-empty-state">
                    <span className="db-empty-icon">🚗</span>
                    <h3>No cars listed yet</h3>
                    <p>Start by adding your first luxury vehicle.</p>
                    <button className="db-btn-gold" onClick={() => setSection('add-car')}>+ Add Car</button>
                </div>
            ) : (
                <div className="db-car-table-wrap">
                    <table className="db-car-table">
                        <thead>
                            <tr>
                                <th>Vehicle</th>
                                <th>Year</th>
                                <th>Price/Day</th>
                                <th>Fuel</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myCars.map(car => (
                                <tr key={car.id}>
                                    <td>
                                        <div className="db-table-car">
                                            <div className="db-table-car-img">
                                                {car.image_url
                                                    ? <img src={car.image_url} alt="" />
                                                    : <span>🚗</span>
                                                }
                                            </div>
                                            <div>
                                                <span className="db-table-brand">{car.brand}</span>
                                                <span className="db-table-model">{car.model}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{car.year}</td>
                                    <td className="db-table-price">${car.price_per_day}</td>
                                    <td>{car.fuel_type}</td>
                                    <td>
                                        <span className={`db-badge db-badge-${car.status || 'available'}`}>
                                            {car.status || 'available'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="db-table-actions">
                                            <button className="db-act-edit" onClick={() => startEdit(car)} title="Edit">✏️</button>
                                            <button className="db-act-del" onClick={() => handleDeleteCar(car.id)} title="Delete">🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );

    const renderBookings = () => (
        <div className="db-bookings">
            <div className="db-section-header">
                <h2 className="db-section-title">Manage Bookings</h2>
                <p className="db-section-sub">Track all reservations on your vehicles.</p>
            </div>

            {bookings.length === 0 ? (
                <div className="db-empty-state">
                    <span className="db-empty-icon">📋</span>
                    <h3>No bookings yet</h3>
                    <p>Bookings will appear here once customers reserve your vehicles.</p>
                </div>
            ) : (
                <div className="db-car-table-wrap">
                    <table className="db-car-table">
                        <thead>
                            <tr>
                                <th>Vehicle</th>
                                <th>Pickup</th>
                                <th>Return</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(b => (
                                <tr key={b.id}>
                                    <td>
                                        <span className="db-table-brand">{b.car?.brand} </span>
                                        <span className="db-table-model">{b.car?.model}</span>
                                    </td>
                                    <td>{b.pickup_date}</td>
                                    <td>{b.return_date}</td>
                                    <td className="db-table-price">${b.total_price}</td>
                                    <td>
                                        <span className={`db-badge db-badge-${b.status}`}>{b.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );

    // ─────────────────────────────
    // MAIN RENDER
    // ─────────────────────────────
    return (
        <div className="db-page">
            {/* Sidebar */}
            <aside className="db-sidebar">
                <div className="db-sidebar-top">
                    {/* Avatar */}
                    <div className="db-avatar">
                        <div className="db-avatar-circle">
                            {(user?.name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div className="db-avatar-info">
                            <span className="db-avatar-name">{user?.name || 'User'}</span>
                            <span className="db-avatar-role">Car Owner</span>
                        </div>
                    </div>

                    {/* Nav */}
                    <nav className="db-nav">
                        {SIDEBAR_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`db-nav-item ${section === item.id ? 'db-nav-active' : ''}`}
                                onClick={() => { setSection(item.id); setEditingCar(null); setFormMsg(null); }}
                            >
                                <span className="db-nav-icon">{item.icon}</span>
                                <span className="db-nav-label">{item.label}</span>
                                {section === item.id && <span className="db-nav-indicator" />}
                            </button>
                        ))}
                    </nav>
                </div>

                <button className="db-back-home" onClick={onBack}>
                    ← Back to Home
                </button>
            </aside>

            {/* Main content */}
            <main className="db-main">
                {loading ? (
                    <div className="db-loading">
                        <div className="db-spinner" />
                        <p>Loading dashboard...</p>
                    </div>
                ) : (
                    <>
                        {section === 'overview' && renderOverview()}
                        {section === 'add-car'  && renderAddCar()}
                        {section === 'my-cars'   && renderMyCars()}
                        {section === 'bookings'  && renderBookings()}
                    </>
                )}
            </main>
        </div>
    );
}
