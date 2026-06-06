import React from 'react';
import CarsList from '../components/cars/CarsList'; // Importi l-component li s--w--b--n--a

const CarsPage = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>All Available Cars</h1>
            <CarsList /> {/* Hna fin ghadi t-ban l-list */}
        </div>
    );
};

export default CarsPage;