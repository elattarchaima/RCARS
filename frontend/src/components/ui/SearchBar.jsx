import React, { useState, useContext } from 'react';
// Import AuthContext using the correct relative path
import { AuthContext } from '../../context/AuthContext';

// We receive 'onOpenLogin' as a prop from App.jsx
function SearchBar({ onOpenLogin }) {
    const { token } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        location: '',
        pickupDate: '',
        returnDate: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSearch = (e) => {
        e.preventDefault();

        // Check if the user is authenticated using the token
        if (!token) {
            // Trigger the modal instead of navigating
            onOpenLogin();
            return;
        }

        // Proceed with search logic if logged in
        console.log("Searching for:", formData);
        alert(`Searching for cars in ${formData.location} from ${formData.pickupDate}`);
    };

    return (
        <div className="search-bar-container mx-auto">
            {/* Field 1: Location */}
            <div className="search-field">
                <label>Location</label>
                <select name="location" value={formData.location} onChange={handleChange}>
                    <option value="" disabled hidden>Select location</option>
                    <option value="agadir">Agadir</option>
                    <option value="marrakech">Marrakech</option>
                    <option value="casablanca">Casablanca</option>
                </select>
            </div>

            <div className="search-divider"></div>

            {/* Field 2: Pickup Date */}
            <div className="search-field">
                <label>Date & Time</label>
                <input type="datetime-local" name="pickupDate" value={formData.pickupDate} onChange={handleChange} />
            </div>

            <div className="search-divider"></div>

            {/* Field 3: Return Date */}
            <div className="search-field">
                <label>Return</label>
                <input type="datetime-local" name="returnDate" value={formData.returnDate} onChange={handleChange} />
            </div>

            <button className="search-find-btn" onClick={handleSearch}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search me-2" viewBox="0 0 16 16">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
                Find Cars
            </button>
        </div>
    );
}

export default SearchBar;