import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import './RegisterModal.css';

function RegisterModal({ onClose, onOpenLogin }) {
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', passwordConfirm: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.passwordConfirm) {
            setError('Passwords do not match.');
            return;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post('http://127.0.0.1:8001/api/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                password_confirmation: formData.passwordConfirm,
            });
            if (response.data?.token) {
                login(response.data.user, response.data.token);
                onClose();
            } else {
                setError('Registration failed. Please try again.');
            }
        } catch (err) {
            if (err.response?.data?.errors) {
                setError(Object.values(err.response.data.errors).flat().join(' '));
            } else {
                setError(err.response?.data?.message || 'An error occurred. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const EyeIcon = ({ visible }) => visible ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    );

    return (
        <div className="rm-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="rm-card">

                {/* Close */}
                <button className="rm-close" onClick={onClose} aria-label="Close">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>

                {/* Icon badge */}
                <div className="rm-icon-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                </div>

                {/* Header */}
                <div className="rm-header">
                    <h2>Create Account</h2>
                    <p>Join us for premium car rentals</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="rm-form" noValidate>

                    {error && (
                        <div className="rm-error">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            {error}
                        </div>
                    )}

                    {/* Name */}
                    <div className="rm-field">
                        <label htmlFor="rm-name">Full Name</label>
                        <div className="rm-input-wrap">
                            <span className="rm-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                            </span>
                            <input
                                type="text"
                                id="rm-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                                disabled={loading}
                                autoComplete="name"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="rm-field">
                        <label htmlFor="rm-email">Email Address</label>
                        <div className="rm-input-wrap">
                            <span className="rm-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                    <polyline points="22,6 12,13 2,6"/>
                                </svg>
                            </span>
                            <input
                                type="email"
                                id="rm-email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                required
                                disabled={loading}
                                autoComplete="email"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="rm-field">
                        <label htmlFor="rm-password">Password</label>
                        <div className="rm-input-wrap">
                            <span className="rm-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                                </svg>
                            </span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="rm-password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Min. 6 characters"
                                required
                                disabled={loading}
                                autoComplete="new-password"
                            />
                            <button type="button" className="rm-eye-btn" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                                <EyeIcon visible={showPassword} />
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="rm-field">
                        <label htmlFor="rm-confirm">Confirm Password</label>
                        <div className="rm-input-wrap">
                            <span className="rm-input-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                            </span>
                            <input
                                type={showConfirm ? 'text' : 'password'}
                                id="rm-confirm"
                                name="passwordConfirm"
                                value={formData.passwordConfirm}
                                onChange={handleChange}
                                placeholder="Repeat your password"
                                required
                                disabled={loading}
                                autoComplete="new-password"
                            />
                            <button type="button" className="rm-eye-btn" onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}>
                                <EyeIcon visible={showConfirm} />
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="rm-submit" disabled={loading}>
                        {loading ? (
                            <span className="rm-spinner" />
                        ) : (
                            <>
                                Create Account
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"/>
                                    <polyline points="12 5 19 12 12 19"/>
                                </svg>
                            </>
                        )}
                    </button>
                </form>

                {/* Footer */}
                <p className="rm-footer">
                    Already have an account?{' '}
                    <button type="button" className="rm-switch" onClick={onOpenLogin}>
                        Sign in
                    </button>
                </p>

            </div>
        </div>
    );
}

export default RegisterModal;
