import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { adminCreatePlaceFetch } from '../store/slices/adminSlice';
import './AddPlace.css';

function AddPlace() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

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
            const formDataToSend = new FormData();
            formDataToSend.append('title', formData.title);
            formDataToSend.append('category', formData.category);
            formDataToSend.append('city', formData.city || 'Unknown');
            formDataToSend.append('priceRange', formData.priceRange || '$');
            formDataToSend.append('rating', formData.rating || 0);
            formDataToSend.append('reviewsCount', formData.reviewsCount || 0);
            formDataToSend.append('description', formData.description || '');
            formDataToSend.append('amenities', JSON.stringify(selectedAmenities));

            await dispatch(adminCreatePlaceFetch(formDataToSend));
            alert('Place created successfully!');
            navigate('/admin');
        } catch (err) {
            setError('Failed to create place. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="add-place-page">
            <div className="add-place-container">
                <h1>Add New Place</h1>
                
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="add-place-form">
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
                        <label htmlFor="city">City</label>
                        <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="Enter city"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="priceRange">Price Range</label>
                            <select
                                id="priceRange"
                                name="priceRange"
                                value={formData.priceRange}
                                onChange={handleInputChange}
                            >
                                <option value="">Select Price Range</option>
                                <option value="$">$</option>
                                <option value="$$">$$</option>
                                <option value="$$$">$$$</option>
                                <option value="$$$$">$$$$</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="rating">Rating</label>
                            <input
                                type="number"
                                id="rating"
                                name="rating"
                                value={formData.rating}
                                onChange={handleInputChange}
                                placeholder="0-5"
                                min="0"
                                max="5"
                                step="0.1"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="reviewsCount">Reviews Count</label>
                        <input
                            type="number"
                            id="reviewsCount"
                            name="reviewsCount"
                            value={formData.reviewsCount}
                            onChange={handleInputChange}
                            placeholder="0"
                            min="0"
                        />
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
                                <label key={amenity} className="amenity-checkbox-add">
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
                        <button type="submit" className="btn-submit-add" disabled={isSubmitting}>
                            {isSubmitting ? 'Creating...' : 'Create Place'}
                        </button>
                        <button type="button" className="btn-cancel-add" onClick={() => navigate('/admin')}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddPlace;
