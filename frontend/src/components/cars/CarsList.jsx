import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CarsList = () => {
    const [cars, setCars] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:8001/api/cars')
            .then(response => {
                setCars(response.data);
            })
            .catch(error => {
                console.error("Error fetching data: ", error);
            });
    }, []);

    return (
        <div>
            <h1>List of Cars</h1>
            {cars.map(car => (
                <div key={car.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                    <h3>{car.brand} {car.model}</h3>
                    <p>Price: {car.price_per_day} DH/day</p>
                    <p>{car.description}</p>
                </div>
            ))}
        </div>
    );
};

export default CarsList;