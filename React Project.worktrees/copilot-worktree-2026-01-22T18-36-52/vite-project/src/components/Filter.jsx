import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getId, toggleWishlist, toggleLoginPopup, placesFetch } from '../store/slices/placesSlice';
import Title from './Title';
import '../Filter.css';

function Filter() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { places, wishlist, isUserLoggedIn, loading } = useSelector((state) => state.placesState);

    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedCity, setSelectedCity] = useState('all');
    const [priceRange, setPriceRange] = useState('all');
    const [showAmenities, setShowAmenities] = useState(false);
    const [amenities, setAmenities] = useState([]);
    const [rating, setRating] = useState(0);
    
    const categories = ['all', 'hotel', 'restaurant', 'cafe', 'museum', 'nature', 'attraction', 'shopping'];
    const cities = ['all', ...new Set(places.map(p => p.city))];
    const priceRanges = ['all', '$', '$$', '$$$', '$$$$'];

    useEffect(() => {
        dispatch(placesFetch());
    }, [dispatch]);

    const filteredPlaces = places.filter(place => {
        if (selectedCategory !== 'all' && place.category !== selectedCategory) return false;
        if (selectedCity !== 'all' && place.city !== selectedCity) return false;
        if (priceRange !== 'all' && place.priceRange !== priceRange) return false;
        if (amenities.length > 0 && !amenities.some(amenity => place.amenities?.includes(amenity))) return false;
        if (rating > 0 && place.rating < rating) return false;
        return true;
    });

    const handlePlaceClick = (id) => {
        dispatch(getId(id));
        navigate(`/place/${id}`);
    };

    const handleSave = (id, e) => {
        e.stopPropagation();
        if (!isUserLoggedIn) {
            dispatch(toggleLoginPopup());
        } else {
            dispatch(toggleWishlist(id));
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

    const handleMapMarkerClick = (place) => {
        handlePlaceClick(place.id);
    };

    return (
        <>
            <Title />
            <div className="filter-page">
                <div className="filter-container">
                    {/* Left Panel - Listings */}
                    <div className="filter-left">
                        <div className="filter-header">
                            <div className="breadcrumb-filter">
                                <span>Asia &gt; Azerbaijan &gt; Absheron Region &gt; Baku &gt; Baku Hotels</span>
                            </div>
                            <h1>Baku Hotels and Places to Stay</h1>
                            <div className="filter-search-params">
                                <span>Check In: <strong>Sun, Feb 01</strong></span>
                                <span>Check Out: <strong>Fri, Feb 06</strong></span>
                                <span>Rooms/Guests: <strong>1 Room, 2 Guests</strong></span>
                            </div>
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
                            </div>
                            <div className="filter-results-summary">
                                <span>{filteredPlaces.length} properties in Baku</span>
                                <span className="sort-by">Sort by: Best Value</span>
                            </div>
                        </div>

                        <div className="filter-listings">
                            {filteredPlaces.map((place) => {
                                const isLiked = wishlist.includes(place.id);
                                return (
                                    <div 
                                        key={place.id} 
                                        className="filter-hotel-card"
                                        onClick={() => handlePlaceClick(place.id)}
                                    >
                                        <div className="filter-hotel-image">
                                            <img src={place.photos[0]} alt={place.title} />
                                            <button 
                                                className="filter-heart-btn"
                                                onClick={(e) => handleSave(place.id, e)}
                                            >
                                                <svg viewBox="0 0 32 32" width="20" height="20">
                                                    <path 
                                                        d="M16 28c7-4.73 14-10 14-17a6.78 6.78 0 0 0-6.8-6.8c-2.21 0-4.41 1.21-5.53 3.14a1.2 1.2 0 0 1-2.33 0c-1.13-1.93-3.32-3.14-5.54-3.14A6.78 6.78 0 0 0 2 11c0 7 7 12.27 14 17z" 
                                                        fill={isLiked ? "red" : "rgba(255,255,255,0.8)"}
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className="filter-hotel-info">
                                            <div className="filter-hotel-rating">
                                                <span className="rating-num">{place.rating}</span>
                                                <div className="bubbles-container">
                                                    {renderBubbles(place.rating)}
                                                </div>
                                                <span className="review-count">({place.reviewsCount} reviews)</span>
                                            </div>
                                            <h3>{place.title}</h3>
                                            <p className="filter-value-badge">#1 Best Value of {filteredPlaces.length} places to stay in Baku</p>
                                            <p className="filter-mentions">Great View • Charming • Business</p>
                                            <div className="filter-price-row">
                                                <button className="filter-view-btn">View hotel</button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Panel - Map */}
                    <div className="filter-right">
                        <div className="filter-map-container">
                            <button className="filter-map-search-btn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.35-4.35"></path>
                                </svg>
                                Search this area
                            </button>
                            <div className="filter-map">
                                <iframe
                                    src="https://www.openstreetmap.org/export/embed.html?bbox=49.7,40.3,50.0,40.5&layer=mapnik"
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                ></iframe>
                                {filteredPlaces.map((place) => {
                                    if (!place.coordinates) return null;
                                    const minLng = 49.7;
                                    const maxLng = 50.0;
                                    const minLat = 40.3;
                                    const maxLat = 40.5;
                                    
                                    const left = ((place.coordinates.lng - minLng) / (maxLng - minLng)) * 100;
                                    const top = ((maxLat - place.coordinates.lat) / (maxLat - minLat)) * 100;
                                    
                                    return (
                                        <div
                                            key={place.id}
                                            className="filter-map-marker"
                                            style={{
                                                left: `${Math.max(0, Math.min(100, left))}%`,
                                                top: `${Math.max(0, Math.min(100, top))}%`,
                                            }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleMapMarkerClick(place);
                                            }}
                                            title={place.title}
                                        >
                                            <div className="marker-pin"></div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Filter;
