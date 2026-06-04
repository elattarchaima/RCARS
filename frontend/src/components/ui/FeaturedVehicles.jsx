import React, { useEffect, useRef, useState } from 'react';

const VEHICLES = [
    {
        id: 1,
        name: 'BMW X5',
        type: 'SUV',
        year: '2026',
        price: '$300',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&auto=format&fit=crop&q=60',
        seats: '4 Seats',
        fuel: 'Hybrid',
        transmission: 'Semi-Automatic',
        location: 'Agadir'
    },
    {
        id: 2,
        name: 'Toyota Corolla',
        type: 'Sedan',
        year: '2025',
        price: '$130',
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&auto=format&fit=crop&q=60',
        seats: '4 Seats',
        fuel: 'Diesel',
        transmission: 'Automatic',
        location: 'Agadir'
    },
    {
        id: 3,
        name: 'Jeep Wrangler',
        type: 'SUV',
        year: '2026',
        price: '$200',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&auto=format&fit=crop&q=60',
        seats: '4 Seats',
        fuel: 'Hybrid',
        transmission: 'Automatic',
        location: 'Agadir'
    },
    {
        id: 4,
        name: 'Ford Neo 6',
        type: 'Sedan',
        year: '2025',
        price: '$209',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=500&auto=format&fit=crop&q=60',
        seats: '2 Seats',
        fuel: 'Diesel',
        transmission: 'Semi-Automatic',
        location: 'Agadir'
    },
    {
        id: 5,
        name: 'Audi R8 V10',
        type: 'Sport',
        year: '2026',
        price: '$450',
        image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=500&auto=format&fit=crop&q=60',
        seats: '2 Seats',
        fuel: 'Petrol',
        transmission: 'Automatic',
        location: 'Agadir'
    },
    {
        id: 6,
        name: 'Mercedes AMG',
        type: 'Sport',
        year: '2026',
        price: '$400',
        image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=500&auto=format&fit=crop&q=60',
        seats: '2 Seats',
        fuel: 'Petrol',
        transmission: 'Automatic',
        location: 'Agadir'
    }
];

export default function FeaturedVehicles() {
    const gridRef = useRef(null);
    const [selectedCar, setSelectedCar] = useState(null);
    const [formData, setFormData] = useState({ name: '', phone: '', startDate: '', endDate: '' });

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const cards = entry.target.querySelectorAll('.fv-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('reveal');
                        }, index * 120);
                    });
                }
            });
        }, { threshold: 0.05 });

        if (gridRef.current) observer.observe(gridRef.current);
        return () => observer.disconnect();
    }, []);

    const handleBookingSubmit = (e) => {
        e.preventDefault();
        alert(`Success! Booking request sent for ${selectedCar.name}.\nWe will call you at ${formData.phone}`);
        setSelectedCar(null);
        setFormData({ name: '', phone: '', startDate: '', endDate: '' });
    };

    return (
        <section className="fv-section">
            <div className="fv-container">

                <div className="fv-header">
                    <h2 className="fv-title">Featured Vehicles</h2>
                    <p className="fv-subtitle">Explore our selection of premium vehicles available for your next adventure.</p>
                </div>

                <div className="fv-grid" ref={gridRef}>
                    {VEHICLES.map((car) => (
                        <div key={car.id} className="fv-card">

                            <div className="fv-image-wrapper">
                                <span className="fv-badge">Available Now</span>
                                <img src={car.image} alt={car.name} className="fv-image" />
                                <div className="fv-price-tag">
                                    <span className="fv-price-amount">{car.price}</span>
                                    <span className="fv-price-period"> / day</span>
                                </div>
                            </div>

                            <div className="fv-info">
                                <h3 className="fv-car-name">{car.name}</h3>
                                <span className="fv-car-type">{car.type} • {car.year}</span>

                                <div className="fv-specs-grid">
                                    <div className="fv-spec-item">
                                        <svg className="fv-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                        <span className="fv-spec-text">{car.seats}</span>
                                    </div>
                                    <div className="fv-spec-item">
                                        <svg className="fv-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 22V2a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v20" /><path d="M7 5h2" /><path d="M7 9h2" /><path d="M15 5h2" /><path d="M15 9h2" /></svg>
                                        <span className="fv-spec-text">{car.fuel}</span>
                                    </div>
                                    <div className="fv-spec-item">
                                        <svg className="fv-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                                        <span className="fv-spec-text">{car.transmission}</span>
                                    </div>
                                    <div className="fv-spec-item">
                                        <svg className="fv-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                        <span className="fv-spec-text">{car.location}</span>
                                    </div>
                                </div>

                                <button className="fv-book-btn" onClick={() => setSelectedCar(car)}>
                                    Book Now
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

            </div>

            {selectedCar && (
                <div className="fv-modal-overlay" onClick={() => setSelectedCar(null)}>
                    <div className="fv-modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="fv-modal-header">
                            <h3>Rent {selectedCar.name}</h3>
                            <button className="fv-modal-close" onClick={() => setSelectedCar(null)}>&times;</button>
                        </div>
                        <form onSubmit={handleBookingSubmit} className="fv-modal-form">
                            <div className="fv-form-group">
                                <label>Full Name</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="John Doe" />
                            </div>
                            <div className="fv-form-group">
                                <label>Phone Number</label>
                                <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+212 600 000000" />
                            </div>
                            <div className="fv-form-grid">
                                <div className="fv-form-group">
                                    <label>Start Date</label>
                                    <input type="date" required value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
                                </div>
                                <div className="fv-form-group">
                                    <label>End Date</label>
                                    <input type="date" required value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} />
                                </div>
                            </div>
                            <button type="submit" className="fv-submit-btn">Confirm Reservation</button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}