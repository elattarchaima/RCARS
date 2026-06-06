import React, { useEffect, useRef } from 'react';

export default function EarnSection({ onNavigateCars }) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                }
            });
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="es-section">
            <div className="es-container" ref={sectionRef}>

                <div className="es-content">
                    <h2 className="es-title">Do You Own a Luxury Car?</h2>
                    <p className="es-text">
                        Monetize your vehicle effortlessly by listing it on NovaLeaf.
                        We take care of insurance, driver verification and secure payments — so you can earn passive income, stress-free.
                    </p>
                    <button className="es-btn" onClick={onNavigateCars}>List your car</button>
                </div>

                <div className="es-image-container">
                    <img
                        src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&auto=format&fit=crop&q=60"
                        alt="Luxury Car"
                        className="es-car-img"
                    />
                </div>

            </div>
        </section>
    );
}