import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { adminUpdatePlaceFetch, adminPlacesFetch } from '../store/slices/adminSlice';
import './AdminPanel.css';

function AdminEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const { places, loading } = useSelector((state) => state.adminState);
    const [place, setPlace] = useState(null);
    const [pageLoading, setPageLoading] = useState(true);

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        city: '',
        priceRange: '',
        rating: '',
        reviewsCount: '',
        description: '',
        amenities: []
    });

    const [selectedAmenities, setSelectedAmenities] = useState([]);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const allAmenities = ['Wi-Fi', 'Swimming Pool', 'Spa', 'Restaurant', 'Fitness Center', 'Parking', 'Room Service', 'Pets Allowed'];

    useEffect(() => {
        const fetchPlaces = async () => {
            setPageLoading(true);
            try {
                const result = await dispatch(adminPlacesFetch());
                if (result.payload && result.payload.length > 0) {
                    const foundPlace = result.payload.find(p => {
                        return p.id === parseInt(id) || p.id === id || p.id === Number(id);
                    });
                    setPlace(foundPlace || null);
                }
                setPageLoading(false);
            } catch (err) {
                console.error('Error fetching places:', err);
                setPageLoading(false);
            }
        };

        if (!places || places.length === 0) {
            fetchPlaces();
        } else {
            const foundPlace = places.find(p => {
                return p.id === parseInt(id) || p.id === id || p.id === Number(id);
            });
            setPlace(foundPlace || null);
            setPageLoading(false);
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (places && places.length > 0 && !place) {
            const foundPlace = places.find(p => {
                return p.id === parseInt(id) || p.id === id || p.id === Number(id);
            });
            if (foundPlace) {
                setPlace(foundPlace);
                setPageLoading(false);
            }
        }
    }, [places, id, place]);

    useEffect(() => {
        if (place) {
            setFormData({
                title: place.title || '',
                category: place.category || '',
                city: place.city || '',
                priceRange: place.priceRange || '',
                rating: place.rating || '',
                reviewsCount: place.reviewsCount || '',
                description: place.description || '',
                amenities: place.amenities || []
            });
            setSelectedAmenities(place.amenities || []);
        }
    }, [place]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleAmenityToggle = (amenity) => {
        if (selectedAmenities.includes(amenity)) {
            setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
        } else {
            setSelectedAmenities([...selectedAmenities, amenity]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        if (!formData.title || !formData.category) {
            setError('Please fill in Title and Category');
            setIsSubmitting(false);
            return;
        }

        try {
            const updatedData = {
                ...formData,
                amenities: selectedAmenities
            };

            await dispatch(adminUpdatePlaceFetch({ id: parseInt(id) || id, formData: updatedData }));
            alert('Place updated successfully!');
            navigate('/admin');
        } catch (err) {
            setError('Failed to update place. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (pageLoading || loading) {
        return (
            <div style={{ 
                padding: '40px 20px', 
                textAlign: 'center', 
                fontSize: '16px',
                minHeight: 'calc(100vh - 200px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div>
                    <p>Loading place details...</p>
                    <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>Place ID: {id}</p>
                </div>
            </div>
        );
    }

    if (!place) {
        return (
            <div style={{ 
                padding: '40px 20px', 
                textAlign: 'center',
                minHeight: 'calc(100vh - 200px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div>
                    <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>Place not found (ID: {id})</p>
                    <p style={{ fontSize: '14px', color: '#999', marginBottom: '20px' }}>Please check if the place exists</p>
                    <button 
                        onClick={() => navigate('/admin')}
                        style={{ padding: '10px 20px', backgroundColor: '#00aa6c', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
                    >
                        Back to Admin Panel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-edit-page">
            <div className="admin-edit-container">
                <h1>Edit Place</h1>
                
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label htmlFor="title">Title *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="Enter place title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category *</label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="hotel">Hotels</option>
                            <option value="restaurant">Restaurants</option>
                            <option value="cafe">Cafes</option>
                            <option value="museum">Museums</option>
                            <option value="nature">Nature</option>
                            <option value="attraction">Attractions</option>
                            <option value="shopping">Shopping</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Enter place description"
                            rows="5"
                        />
                    </div>

                    <div className="form-group">
                        <label>Amenities</label>
                        <div className="amenities-grid">
                            {allAmenities.map(amenity => (
                                <label key={amenity} className="amenity-checkbox-edit">
                                    <input
                                        type="checkbox"
                                        checked={selectedAmenities.includes(amenity)}
                                        onChange={() => handleAmenityToggle(amenity)}
                                    />
                                    <span>{amenity}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Updating...' : 'Update Place'}
                        </button>
                        <button type="button" className="btn-cancel" onClick={() => navigate('/admin')}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminEdit;
