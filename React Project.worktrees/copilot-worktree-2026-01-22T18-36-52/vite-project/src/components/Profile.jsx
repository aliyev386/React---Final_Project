import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, getId, placesFetch, toggleLoginPopup, toggleWishlist } from '../store/slices/placesSlice';
import Title from './Title';
import '../Profile.css';

function Profile() {
    const { user, isUserLoggedIn, wishlist, places, reviews, loading } = useSelector((state) => state.placesState);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('saved');

    // make sure places are loaded when user lands directly on profile
    useEffect(() => {
        if (!places || places.length === 0) {
            dispatch(placesFetch());
        }
    }, [dispatch, places]);

    if (!isUserLoggedIn || !user) {
        navigate('/login');
        return null;
    }

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const handlePlaceClick = (id) => {
        dispatch(getId(id));
        navigate(`/place/${id}`);
    };

    const wishlistPlaces = places.filter(place => wishlist.includes(place.id));
    const hasWishlist = wishlist && wishlist.length > 0;
    const showSavedGrid = wishlistPlaces.length > 0;
    const showEmpty = !hasWishlist && wishlistPlaces.length === 0;

    const myReviews = (reviews || []).filter(r => r.userEmail === user?.email);
    const myReviewCards = myReviews
        .map(r => ({ review: r, place: places.find(p => String(p.id) === String(r.placeId)) }))
        .filter(x => x.place);

    const renderBubbles = (rating) => {
        const bubbles = [];
        for (let i = 1; i <= 5; i++) {
            const diff = rating - (i - 1);
            if (diff >= 0.8) {
                bubbles.push(<span key={i} className="bubble full"></span>);
            }
            else if (diff >= 0.3 && diff < 0.8) {
                bubbles.push(<span key={i} className="bubble half"></span>);
            }
            else {
                bubbles.push(<span key={i} className="bubble empty"></span>);
            }
        }
        return bubbles;
    };

    return (
        <>
            <Title />
            <div className="tripadvisor-profile">
                <div className="profile-wrapper">
                    <aside className="profile-sidebar">
                        <div className="profile-info-section">
                            <div className="profile-avatar-large">
                        {user.firstName[0]}{user.lastName[0]}
                    </div>
                            <h1 className="profile-name">{user.firstName} {user.lastName}</h1>
                            <p className="profile-email">{user.email}</p>
                        </div>

                        <nav className="profile-nav">
                            <button
                                className={`nav-item ${activeTab === 'saved' ? 'active' : ''}`}
                                onClick={() => setActiveTab('saved')}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                                </svg>
                                <span>Saved</span>
                            </button>
                            <button
                                className={`nav-item ${activeTab === 'reviews' ? 'active' : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                                <span>Reviews</span>
                            </button>
                            <button
                                className={`nav-item ${activeTab === 'photos' ? 'active' : ''}`}
                                onClick={() => setActiveTab('photos')}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                    <polyline points="21 15 16 10 5 21"></polyline>
                                </svg>
                                <span>Photos</span>
                            </button>
                            <button
                                className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                                onClick={() => setActiveTab('settings')}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="3"></circle>
                                    <path d="M12 1v6m0 6v6m9-9h-6M3 12h6m7-9l-4 4m4 4l-4 4m-4-8l-4 4m4 4l-4 4"></path>
                                </svg>
                                <span>Settings</span>
                            </button>
                            <button className="nav-item logout-item" onClick={handleLogout}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                    <polyline points="16 17 21 12 16 7"></polyline>
                                    <line x1="21" y1="12" x2="9" y2="12"></line>
                                </svg>
                                <span>Log Out</span>
                            </button>
                        </nav>
                    </aside>

                    <main className="profile-content">
                        {activeTab === 'saved' && (
                            <div className="saved-section">
                                <div className="section-header">
                                    <h2>Saved Places</h2>
                                    <p className="section-subtitle">{wishlistPlaces.length} saved {wishlistPlaces.length === 1 ? 'place' : 'places'}</p>
                                </div>

                                {showSavedGrid ? (
                                    <div className="saved-places-grid">
                                        {wishlistPlaces.map(place => {
                                            const isLiked = wishlist.includes(place.id);
                                            return (
                                                <div key={place.id} className="place-card">
                                                    <div className="card-image-wrapper">
                                                        <img src={place.photos[0]} alt={place.title} className="card-img" />
                                                        <button
                                                            className="heart-button"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (!isUserLoggedIn) {
                                                                    dispatch(toggleLoginPopup());
                                                                } else {
                                                                    dispatch(toggleWishlist(place.id));
                                                                }
                                                            }}
                                                        >
                                                            <svg
                                                                viewBox="0 0 32 32"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="heart-svg"
                                                                style={{
                                                                    fill: isLiked ? "red" : "rgba(0, 0, 0, 0.5)",
                                                                    stroke: "white",
                                                                    strokeWidth: "2px",
                                                                    transition: "fill 0.3s ease"
                                                                }}
                                                            >
                                                                <path d="M16 28.5s-12-7.208-12-14.5C4 8.523 7.523 5 11.917 5c2.392 0 4.542 1.25 5.083 3.5.541-2.25 2.691-3.5 5.083-3.5C26.477 5 30 8.523 30 14c0 7.292-12 14.5-12 14.5z" />
                                                            </svg>
                                                        </button>

                                                        <button className="wishlist-btn">
                                                            <svg viewBox="0 0 32 32" width="20" height="20"><path d="M16 28c7-4.73 14-10 14-17a6.78 6.78 0 0 0-6.8-6.8c-2.21 0-4.41 1.21-5.53 3.14a1.2 1.2 0 0 1-2.33 0c-1.13-1.93-3.32-3.14-5.54-3.14A6.78 6.78 0 0 0 2 11c0 7 7 12.27 14 17z"></path></svg>
                                                        </button>
                                                    </div>

                                                    <div className="card-content" onClick={() => handlePlaceClick(place.id)}>
                                                        <h4 className="card-title">{place.title}</h4>
                                                        <div className="card-rating">
                                                            <div className="bubbles">
                                                                <span className="rating">{place.rating}  </span>
                                                                {renderBubbles(place.rating)}
                                                                <span className="rating-count"> ({place.reviewsCount})</span>
                                                            </div>
                                                        </div>
                                                        <p className="card-price">from <strong>{place.priceRange || "$50"}</strong> per adult</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : showEmpty ? (
                                    <div className="empty-state">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                                        </svg>
                                        <h3>No saved places yet</h3>
                                        <p>Start exploring and save your favorite places!</p>
                                        <button className="explore-btn" onClick={() => navigate('/')}>Explore Places</button>
                                    </div>
                                ) : (
                                    <div className="empty-state">
                                        <h3>Loading saved places...</h3>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="reviews-section">
                                <div className="section-header">
                                    <h2>Reviews</h2>
                                    <p className="section-subtitle">{myReviewCards.length} reviews</p>
                                </div>

                                {myReviewCards.length === 0 ? (
                                    <div className="empty-state">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                        </svg>
                                        <h3>No reviews yet</h3>
                                        <p>Write a review from a place detail page.</p>
                                    </div>
                                ) : (
                                    <div className="saved-places-grid">
                                        {myReviewCards.map(({ review, place }) => {
                                            const isLiked = wishlist.includes(place.id);
                                            return (
                                                <div key={review.id} className="place-card">
                                                    <div className="card-image-wrapper">
                                                        <img src={place.photos[0]} alt={place.title} className="card-img" />
                                                        <button
                                                            className="heart-button"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (!isUserLoggedIn) {
                                                                    dispatch(toggleLoginPopup());
                                                                } else {
                                                                    dispatch(toggleWishlist(place.id));
                                                                }
                                                            }}
                                                        >
                                                            <svg
                                                                viewBox="0 0 32 32"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="heart-svg"
                                                                style={{
                                                                    fill: isLiked ? "red" : "rgba(0, 0, 0, 0.5)",
                                                                    stroke: "white",
                                                                    strokeWidth: "2px",
                                                                    transition: "fill 0.3s ease"
                                                                }}
                                                            >
                                                                <path d="M16 28.5s-12-7.208-12-14.5C4 8.523 7.523 5 11.917 5c2.392 0 4.542 1.25 5.083 3.5.541-2.25 2.691-3.5 5.083-3.5C26.477 5 30 8.523 30 14c0 7.292-12 14.5-12 14.5z" />
                                                            </svg>
                                                        </button>

                                                        <button className="wishlist-btn">
                                                            <svg viewBox="0 0 32 32" width="20" height="20"><path d="M16 28c7-4.73 14-10 14-17a6.78 6.78 0 0 0-6.8-6.8c-2.21 0-4.41 1.21-5.53 3.14a1.2 1.2 0 0 1-2.33 0c-1.13-1.93-3.32-3.14-5.54-3.14A6.78 6.78 0 0 0 2 11c0 7 7 12.27 14 17z"></path></svg>
                                                        </button>
                </div>

                                                    <div className="card-content" onClick={() => handlePlaceClick(place.id)}>
                                                        <h4 className="card-title">{place.title}</h4>
                                                        <div className="card-rating">
                                                            <div className="bubbles">
                                                                <span className="rating">{review.rating}  </span>
                                                                {renderBubbles(review.rating)}
                                                            </div>
                                                        </div>
                                                        <p className="profile-review-title">{review.title}</p>
                                                        <p className="profile-review-snippet">{review.text}</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'photos' && (
                            <div className="photos-section">
                                <div className="section-header">
                                    <h2>Photos</h2>
                                    <p className="section-subtitle">Your uploaded photos</p>
                                </div>
                                <div className="empty-state">
                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                        <polyline points="21 15 16 10 5 21"></polyline>
                                    </svg>
                                    <h3>No photos yet</h3>
                                    <p>Upload photos from your travels!</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="settings-section">
                                <div className="section-header">
                                    <h2>Account Settings</h2>
                                    <p className="section-subtitle">Manage your account preferences</p>
                                </div>
                                <div className="settings-content">
                                    <div className="setting-item">
                                        <label>First Name</label>
                                        <input type="text" value={user.firstName} readOnly />
                                    </div>
                                    <div className="setting-item">
                                        <label>Last Name</label>
                                        <input type="text" value={user.lastName} readOnly />
                                    </div>
                                    <div className="setting-item">
                                        <label>Email</label>
                                        <input type="email" value={user.email} readOnly />
                                    </div>
                                    <div className="setting-note">
                                        <p>Account settings cannot be changed at this time.</p>
                </div>
            </div>
        </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}

export default Profile;