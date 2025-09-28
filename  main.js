import React, { useState, useEffect } from 'react';

// Composante pour afficher un seul véhicule
const CarCard = ({ car }) => {
    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', width: '300px', borderRadius: '5px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <img src={`/images/${car.id}.jpg`} alt={car.model} style={{ width: '100%', height: 'auto', borderRadius: '3px' }} />
            <h3>{car.year} {car.make} {car.model}</h3>
            <p style={{ fontWeight: 'bold', color: '#007bff' }}>Prix: {car.price} €</p>
            <p>Kilométrage: {car.mileage} km</p>
            <p>Carburant: {car.fuelType}</p>
            <button style={{ padding: '8px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                Voir les Détails
            </button>
        </div>
    );
};

// Composante principale de l'inventaire
const Inventory = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Dans un vrai projet, ceci ferait un appel au Backend (Node/Express)
        // fetch('/api/vehicles')
        // .then(res => res.json())
        // .then(data => { setCars(data); setLoading(false); });
        
        // Simulation des données en attendant le Backend
        const simulatedData = [
            { id: 1, make: 'Tesla', model: 'Model 3', year: 2021, price: '35 000', mileage: '20 000', fuelType: 'Électrique' },
            { id: 2, make: 'Renault', model: 'Clio V', year: 2020, price: '15 500', mileage: '35 000', fuelType: 'Essence' },
            { id: 3, make: 'Peugeot', model: '3008', year: 2019, price: '22 000', mileage: '50 000', fuelType: 'Diesel' },
        ];
        
        setTimeout(() => {
            setCars(simulatedData);
            setLoading(false);
        }, 1000); // Délai de chargement simulé

    }, []);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Notre Inventaire Actuel</h2>
            {loading ? (
                <p>Chargement des véhicules...</p>
            ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
                    {cars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>
            )}
            
            {/* Espace pour les filtres de recherche (Marque, Modèle, Prix, etc.) */}
            <div style={{ marginTop: '30px', padding: '15px', background: '#eee' }}>
                <h3>Filtres de Recherche Avancée (À Construire)</h3>
                {/* Inputs et logiques de filtrage iront ici */}
            </div>
        </div>
    );
};

export default Inventory;