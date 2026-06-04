import React, { useEffect, useRef } from 'react';

const REVIEWS = [
    {
        id: 1,
        name: 'Emma Rodriguez',
        location: 'Barcelona, Spain',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60',
        text: '"I\'ve rented cars from various companies, but the experience with CarRental was exceptional."'
    },
    {
        id: 2,
        name: 'John Smith',
        location: 'New York, USA',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60',
        text: '"CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!"'
    },
    {
        id: 3,
        name: 'Ava Johnson',
        location: 'Sydney, Australia',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=60',
        text: '"I highly recommend CarRental! Their fleet is amazing, and I always feel like I\'m getting the best deal with excellent service."'
    }
];

export default function ReviewsSection({ id }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const cards = entry.target.querySelectorAll('.rv-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('reveal');
                        }, index * 150);
                    });
                }
            });
        }, { threshold: 0.05 });

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="rv-section" id={id}>
            <div className="rv-container">

                <div className="rv-header">
                    <h2 className="rv-title">What Our Customers Say</h2>
                    <p className="rv-subtitle">Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.</p>
                </div>

                <div className="rv-grid" ref={containerRef}>
                    {REVIEWS.map((rev) => (
                        <div key={rev.id} className="rv-card">

                            <div className="rv-user-info">
                                <img src={rev.avatar} alt={rev.name} className="rv-avatar" />
                                <div>
                                    <h3 className="rv-user-name">{rev.name}</h3>
                                    <span className="rv-user-loc">{rev.location}</span>
                                </div>
                            </div>

                            <div className="rv-stars">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="rv-star-icon" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                ))}
                            </div>

                            <p className="rv-text">{rev.text}</p>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}