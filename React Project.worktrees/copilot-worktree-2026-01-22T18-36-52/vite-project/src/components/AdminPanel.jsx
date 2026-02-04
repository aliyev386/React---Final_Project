
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { adminDeletePlaceFetch, adminPlacesFetch } from '../store/slices/adminSlice';
import PlaceCard from './PlaceCard';
import '../Filter.css';
import './AdminPanel.css';
import { useEffect, useState } from 'react';

function AdminPanel() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const { places, loading, error } = useSelector((state) => state.adminState);

    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedCity, setSelectedCity] = useState('all');
    const [priceRange, setPriceRange] = useState('all');
    const [showAmenities, setShowAmenities] = useState(false);
    const [amenities, setAmenities] = useState([]);
    const [rating, setRating] = useState(0);

    const cities = ['all', ...new Set(places.map(p => p.city))];

    useEffect(() => {
        dispatch(adminPlacesFetch());
    }, [dispatch]);

    const filteredPlaces = places.filter(place => {
        if (selectedCategory !== 'all' && place.category !== selectedCategory) return false;
        if (selectedCity !== 'all' && place.city !== selectedCity) return false;
        if (priceRange !== 'all' && place.priceRange !== priceRange) return false;
        if (amenities.length > 0 && !amenities.some(amenity => place.amenities?.includes(amenity))) return false;
        if (rating > 0 && place.rating < rating) return false;
        return true;
    });

    const handleDelete = (id, title) => {
        if (window.confirm(`"${title}" Are you sure you want to delete the place?`)) {
            dispatch(adminDeletePlaceFetch(id));
        }
    };

    const renderBubbles = (rating) => {
        const bubbles = [];
        for (let i = 1; i <= 5; i++) {
            const diff = rating - (i - 1);
            if (diff >= 0.8) {
                bubbles.push(<span key={i} className="bubble full"></span>);
            } else if (diff >= 0.3 && diff < 0.8) {
                bubbles.push(<span key={i} className="bubble half"></span>);
            } else {
                bubbles.push(<span key={i} className="bubble empty"></span>);
            }
        }
        return bubbles;
    };

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">An error occurred while loading data!!!</div>;

    return (
        <div className="filter-page">
            <div className="filter-container">
                <div className="filter-left">
                    <div className="filter-header">
                        <h1>Admin Panel</h1>
                        <div className="filter-buttons-row">
                            <div className="filter-dropdown-wrapper">
                                <select 
                                    className="filter-dropdown"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    <option value="all">All Categories</option>
                                    <option value="hotel">Hotels</option>
                                    <option value="restaurant">Restaurants</option>
                                    <option value="cafe">Cafes</option>
                                    <option value="museum">Museums</option>
                                    <option value="nature">Nature</option>
                                    <option value="attraction">Attractions</option>
                                    <option value="shopping">Shopping</option>
                                </select>
                                <svg className="filter-dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>

                            <div className="filter-dropdown-wrapper">
                                <select 
                                    className="filter-dropdown"
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                >
                                    <option value="all">All Cities</option>
                                    {cities.filter(c => c !== 'all').map(city => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                <svg className="filter-dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>

                            <div className="filter-dropdown-wrapper">
                                <select 
                                    className="filter-dropdown"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                >
                                    <option value="all">Price</option>
                                    <option value="$">$</option>
                                    <option value="$$">$$</option>
                                    <option value="$$$">$$$</option>
                                    <option value="$$$$">$$$$</option>
                                </select>
                                <svg className="filter-dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>

                            <button 
                                className="filter-tag-btn"
                                onClick={() => setShowAmenities(!showAmenities)}
                            >
                                Amenities
                            </button>

                            {showAmenities && (
                                <div className="amenities-dropdown">
                                    {['Wi-Fi', 'Swimming Pool', 'Spa', 'Restaurant', 'Fitness Center', 'Parking', 'Room Service', 'Pets Allowed'].map(amenity => (
                                        <label key={amenity} className="amenity-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={amenities.includes(amenity)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setAmenities([...amenities, amenity]);
                                                    } else {
                                                        setAmenities(amenities.filter(a => a !== amenity));
                                                    }
                                                }}
                                            />
                                            <span>{amenity}</span>
                                        </label>
                                    ))}
                                </div>
                            )}

                            <button 
                                className={`filter-tag-btn ${rating > 0 ? 'active' : ''}`}
                                onClick={() => setRating(rating === 4 ? 0 : 4)}
                            >
                                <span className="bubble-container-small">
                                    {[1,2,3,4,5].map(i => (
                                        <span 
                                            key={i} 
                                            className={`bubble ${i <= rating ? 'full' : 'empty'}`}
                                        ></span>
                                    ))}
                                </span>
                                & up
                            </button>

                            <button 
                                onClick={() => navigate('/admin/create')}
                                style={{ 
                                    padding: '10px 20px', 
                                    backgroundColor: '#00aa6c', 
                                    color: 'white', 
                                    border: 'none', 
                                    borderRadius: '25px', 
                                    cursor: 'pointer', 
                                    fontWeight: 'bold',
                                    marginLeft: 'auto'
                                }}
                            >
                                + Add New Place
                            </button>
                        </div>
                    </div>

                    <div className="filter-listings">
                        {filteredPlaces.length > 0 ? (
                            filteredPlaces.map((place) => (
                                <div key={place.id} className="filter-hotel-card">
                                    <div className="filter-hotel-image">
                                        <img src={place.photos[0]} alt={place.title} />
                                    </div>
                                    <div className="filter-hotel-info">
                                        <h3>{place.title}</h3>
                                        <div className="filter-hotel-rating">
                                            <span className="rating-num">{place.rating}</span>
                                            <div className="bubbles">
                                                {renderBubbles(place.rating)}
                                            </div>
                                            <span className="rating-count">({place.reviewsCount})</span>
                                        </div>
                                        <p className="price-info">from <strong>{place.priceRange}</strong> per adult</p>

                                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                            <button 
                                                onClick={() => navigate(`/admin/edit/${place.id}`)}
                                                style={{ flex: 1, padding: '10px 16px', borderRadius: '6px', border: '1.5px solid #333', background: 'white', cursor: 'pointer', fontWeight: '600', color: '#333', fontSize: '14px' }}
                                                onMouseOver={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                                                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
                                            >
                                                Update
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(place.id, place.title)}
                                                style={{ flex: 1, padding: '10px 16px', borderRadius: '6px', border: '1.5px solid #ff4747', color: '#ff4747', background: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}
                                                onMouseOver={(e) => e.target.style.backgroundColor = '#ffe5e5'}
                                                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No places found matching your filters.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;