import React from 'react';

const LoginModal = ({ onClose, onOpenRegister }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-btn" onClick={onClose}>×</button>
                <h2>Welcome Back</h2>
                <p>Sign in to continue booking</p>

                <form>
                    <input type="email" placeholder="EMAIL ADDRESS" />
                    <input type="password" placeholder="PASSWORD" />
                    <button type="submit" className="submit-btn">SIGN IN</button>
                </form>

                <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                    Don't have an account? <span style={{ color: '#007bff', cursor: 'pointer' }} onClick={onOpenRegister}>Register here</span>
                </p>
            </div>
        </div>
    );
};

export default LoginModal;