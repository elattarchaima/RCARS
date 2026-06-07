import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './DashboardPage.css';

const API = 'http://127.0.0.1:8001/api';
const POLL_INTERVAL = 30000; // 30 seconds live refresh

const SIDEBAR_ITEMS = [
    { id: 'overview',  icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" /></svg>, label: 'Dashboard' },
    { id: 'add-car',   icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>, label: 'Add Car' },
    { id: 'my-cars',   icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2 11.2 2 11.6 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M7 17h10" /></svg>, label: 'Manage Cars' },
    { id: 'bookings',  icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M9 14h6" /><path d="M9 18h6" /><path d="M9 10h6" /></svg>, label: 'Manage Bookings' },
    { id: 'my-rentals',icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9l2 2 4-4" /></svg>, label: 'My Rentals' },
    { id: 'profile',   icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>, label: 'Profile' },
];

export default function DashboardPage({ onBack }) {
    const { user, token } = useContext(AuthContext);
    const [section, setSection] = useState('overview');
    const [stats, setStats]     = useState(null);
    const [myCars, setMyCars]   = useState([]);
    const [bookings, setBookings] = useState([]);
    const [myRentals, setMyRentals] = useState([]);
    const [loading, setLoading] = useState(true);

    // Chat and notifications state
    const [activeChatBooking, setActiveChatBooking] = useState(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);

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

    // Profile photo state
    const [avatarUrl, setAvatarUrl] = useState(() => {
        return localStorage.getItem('rcars_avatar') || '';
    });
    const fileInputRef = React.useRef(null);

    const headers = React.useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

    // ── Auth guard: if no token, exit dashboard ──
    useEffect(() => {
        if (!token) {
            onBack();
        }
    }, [token, onBack]);

    // ── Data fetching ──
    const fetchAll = useCallback(async () => {
        if (!token) return;
        try {
            const [statsRes, carsRes, bookingsRes, rentalsRes] = await Promise.all([
                axios.get(`${API}/dashboard/stats`, { headers }),
                axios.get(`${API}/dashboard/my-cars`, { headers }),
                axios.get(`${API}/dashboard/bookings`, { headers }),
                axios.get(`${API}/bookings`, { headers }),
            ]);
            setStats(statsRes.data);
            setMyCars(carsRes.data);
            setBookings(bookingsRes.data);
            setMyRentals(rentalsRes.data);
        } catch (err) {
            console.error('Dashboard fetch error:', err);
        }
        setLoading(false);
    }, [token, headers]);

    // Initial fetch + live polling every 30s
    useEffect(() => {
        if (!token) return;

        setLoading(true);
        fetchAll();

        const interval = setInterval(fetchAll, POLL_INTERVAL);
        return () => clearInterval(interval);
    }, [token, fetchAll]);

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

    // ── Update Booking Status ──
    const handleUpdateBookingStatus = async (bookingId, status) => {
        try {
            await axios.put(`${API}/bookings/${bookingId}/status`, { status }, { headers });
            fetchAll();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update booking status.');
        }
    };

    // ── Fetch Chat Messages ──
    const fetchChatMessages = useCallback(async (bookingId) => {
        if (!token || !bookingId) return;
        try {
            const res = await axios.get(`${API}/bookings/${bookingId}/messages`, { headers });
            setChatMessages(res.data);
        } catch (err) {
            console.error('Chat fetch error:', err);
        }
    }, [token, headers]);

    // ── Send Chat Message ──
    const sendChatMessage = async (e) => {
        e.preventDefault();
        if (!chatInput.trim() || !activeChatBooking) return;
        const msgText = chatInput;
        setChatInput('');
        try {
            const res = await axios.post(`${API}/bookings/${activeChatBooking.id}/messages`, { message: msgText }, { headers });
            setChatMessages(prev => [...prev, res.data]);
        } catch (err) {
            alert('Failed to send message.');
        }
    };

    // Poll chat messages when a chat panel is active
    useEffect(() => {
        if (!activeChatBooking) return;
        fetchChatMessages(activeChatBooking.id);
        const interval = setInterval(() => {
            fetchChatMessages(activeChatBooking.id);
        }, 5000);
        return () => clearInterval(interval);
    }, [activeChatBooking, fetchChatMessages]);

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

    // ── Profile photo upload ──
    const handleAvatarUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
            alert('Image must be under 2MB.');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result;
            setAvatarUrl(base64);
            localStorage.setItem('rcars_avatar', base64);
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveAvatar = () => {
        setAvatarUrl('');
        localStorage.removeItem('rcars_avatar');
    };

    // ── Stat cards data ──
    const statCards = stats ? [
        { label: 'Total Cars',          value: stats.total_cars,         icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2 11.2 2 11.6 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M7 17h10" /></svg>, color: '#c9a84c' },
        { label: 'Total Bookings',      value: stats.total_bookings,     icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M9 14h6" /><path d="M9 18h6" /><path d="M9 10h6" /></svg>, color: '#60a5fa' },
        { label: 'Pending Bookings',    value: stats.pending_bookings,   icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, color: '#fbbf24' },
        { label: 'Confirmed Bookings',  value: stats.confirmed_bookings, icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>, color: '#4ade80' },
    ] : [];

    // ─────────────────────────────
    // RENDER SECTIONS
    // ─────────────────────────────

    const renderOverview = () => (
        <div className="db-overview">
            <div className="db-section-header">
                <h2 className="db-section-title">Dashboard</h2>
                <p className="db-section-sub">Monitor your fleet performance, bookings, and revenue. <span className="db-live-dot">●</span> Live</p>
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
                    <p className="db-card-sub">Latest customer bookings on your vehicles</p>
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
                    <span className="db-empty-icon">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2 11.2 2 11.6 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M7 17h10" /></svg>
                    </span>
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
                                                    : <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2 11.2 2 11.6 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M7 17h10" /></svg>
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
                                            <button className="db-act-edit" onClick={() => startEdit(car)} title="Edit">
                                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                            </button>
                                            <button className="db-act-del" onClick={() => handleDeleteCar(car.id)} title="Delete">
                                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                                            </button>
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
                <p className="db-section-sub">Track all reservations on your vehicles. <span className="db-live-dot">●</span> Live</p>
            </div>

            {bookings.length === 0 ? (
                <div className="db-empty-state">
                    <span className="db-empty-icon">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M9 14h6" /><path d="M9 18h6" /><path d="M9 10h6" /></svg>
                    </span>
                    <h3>No bookings yet</h3>
                    <p>Bookings will appear here once customers reserve your vehicles.</p>
                </div>
            ) : (
                <div className="db-car-table-wrap">
                    <table className="db-car-table">
                        <thead>
                            <tr>
                                <th>Vehicle</th>
                                <th>Renter</th>
                                <th>Pickup</th>
                                <th>Return</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(b => (
                                <tr key={b.id}>
                                    <td>
                                        <span className="db-table-brand">{b.car?.brand} </span>
                                        <span className="db-table-model">{b.car?.model}</span>
                                    </td>
                                    <td>
                                        <div className="db-renter-info">
                                            <span className="db-renter-name">{b.user?.name || 'Unknown'}</span>
                                            <span className="db-renter-email">{b.user?.email || ''}</span>
                                        </div>
                                    </td>
                                    <td>{b.pickup_date}</td>
                                    <td>{b.return_date}</td>
                                    <td className="db-table-price">${b.total_price}</td>
                                    <td>
                                        <span className={`db-badge db-badge-${b.status}`}>{b.status}</span>
                                    </td>
                                    <td>
                                        {b.status === 'pending' ? (
                                            <div className="db-booking-actions">
                                                <button 
                                                    className="db-btn-approve" 
                                                    onClick={() => handleUpdateBookingStatus(b.id, 'confirmed')}
                                                >
                                                    Confirm
                                                </button>
                                                <button 
                                                    className="db-btn-reject" 
                                                    onClick={() => handleUpdateBookingStatus(b.id, 'rejected')}
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        ) : b.status === 'confirmed' ? (
                                            <button 
                                                className="db-btn-gold" 
                                                onClick={() => setActiveChatBooking(b)}
                                                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                                            >
                                                Chat with Renter
                                            </button>
                                        ) : (
                                            <span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: '0.85rem' }}>
                                                No action required
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );

    const renderProfile = () => (
        <div className="db-profile-section">
            <div className="db-section-header">
                <h2 className="db-section-title">Profile Settings</h2>
                <p className="db-section-sub">Manage your profile photo and account details.</p>
            </div>

            <div className="db-profile-card">
                <div className="db-profile-avatar-row">
                    <div className="db-profile-avatar-preview">
                        {avatarUrl
                            ? <img src={avatarUrl} alt="avatar" />
                            : <span className="db-profile-avatar-placeholder">{(user?.name || 'U').charAt(0).toUpperCase()}</span>
                        }
                    </div>
                    <div className="db-profile-avatar-options">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleAvatarUpload}
                        />
                        <label className="db-avatar-upload-btn" onClick={() => fileInputRef.current?.click()}>
                            Upload Photo
                        </label>
                        {avatarUrl && (
                            <button className="db-avatar-cancel-btn" onClick={handleRemoveAvatar}>
                                Remove Photo
                            </button>
                        )}
                        <p className="db-avatar-hint">JPG, PNG or WebP. Max 2MB.</p>
                    </div>
                </div>

                <div className="db-car-form">
                    <div className="db-form-group db-form-full">
                        <label>Name</label>
                        <input type="text" value={user?.name || ''} disabled />
                        <span className="db-field-hint">Name is managed through your account settings.</span>
                    </div>
                    <div className="db-form-group db-form-full">
                        <label>Email</label>
                        <input type="email" value={user?.email || ''} disabled />
                        <span className="db-field-hint">Email is managed through your account settings.</span>
                    </div>
                </div>
            </div>
        </div>
    );

    // ─────────────────────────────
    // MAIN RENDER
    // ─────────────────────────────
    if (!token) return null; // Guard: don't render if logged out

    return (
        <div className="db-page">
            {/* Sidebar */}
            <aside className="db-sidebar">
                <div className="db-sidebar-top">
                    {/* Avatar */}
                    <div className="db-avatar">
                        <div className="db-avatar-circle">
                            {avatarUrl
                                ? <img src={avatarUrl} alt="avatar" />
                                : (user?.name || 'U').charAt(0).toUpperCase()
                            }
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
                        {section === 'profile'   && renderProfile()}
                    </>
                )}
            </main>
        </div>
    );
}
