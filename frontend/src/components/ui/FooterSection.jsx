import React from 'react';

export default function FooterSection() {
    return (
        <footer className="ft-footer">

            <div className="ft-newsletter">
                <h2 className="ft-ns-title">Never Miss a Deal!</h2>
                <p className="ft-ns-subtitle">Subscribe to get the latest offers, new arrivals, and exclusive discounts</p>
                <form className="ft-ns-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="Enter your email id" className="ft-ns-input" required />
                    <button type="submit" className="ft-ns-btn">Subscribe</button>
                </form>
            </div>

            <div className="ft-container">

                <div className="ft-main-grid">

                    <div className="ft-brand-col">
                        <div className="ft-logo">
                            <svg className="ft-logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="m13 17 5-5-5-5M6 17l5-5-5-5" />
                            </svg>
                            <span className="ft-logo-text">NOVALEAF</span>
                        </div>
                        <p className="ft-brand-desc">
                            Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
                        </p>
                        <div className="ft-socials">
                            <a href="#" className="ft-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                            </a>
                            <a href="#" className="ft-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                            </a>
                            <a href="#" className="ft-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4  9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
                            </a>
                            <a href="#" className="ft-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                            </a>
                        </div>
                    </div>

                    <div className="ft-links-col">
                        <h4 className="ft-col-title">QUICK LINKS</h4>
                        <ul className="ft-links-list">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Browse Cars</a></li>
                            <li><a href="#">List Your Car</a></li>
                            <li><a href="#">About Us</a></li>
                        </ul>
                    </div>

                    <div className="ft-links-col">
                        <h4 className="ft-col-title">RESOURCES</h4>
                        <ul className="ft-links-list">
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Insurance</a></li>
                        </ul>
                    </div>

                    <div className="ft-links-col">
                        <h4 className="ft-col-title">CONTACT</h4>
                        <ul className="ft-links-list ft-contact-list">
                            <li>1234 Luxury Drive</li>
                            <li>Agadir, Morocco</li>
                            <li>+212 567890</li>
                            <li>info@novaleaf.com</li>
                        </ul>
                    </div>

                </div>

                <div className="ft-bottom">
                    <p className="ft-copy">&copy; 2026 NovaLeaf. All rights reserved.</p>
                    <div className="ft-bottom-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Cookies</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}