import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Ads from "./Ads";
import Title from "./Title";
import { toggleWishlist, toggleLoginPopup } from "../store/slices/placesSlice";

function PlaceDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { places, wishlist, isUserLoggedIn } = useSelector((state) => state.placesState);

    const place = places.find(p => String(p.id) === String(id));

    if (!place) return <div className="loading">Loading...</div>;

    const isLiked = wishlist.includes(place.id);

    const handleSaveToggle = () => {
        if (!isUserLoggedIn) {
            dispatch(toggleLoginPopup());
            return;
        }
        dispatch(toggleWishlist(place.id));
    };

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
            <Ads />
            <Title />
            <div className="place-details-page">
                <header className="details-header">
                    <nav className="breadcrumb">
                        Azerbaijan {">"} {place.city} {">"} {place.category}
                    </nav>
                    <div className="title-row">
                        <h1>{place.title}</h1>
                        <div className="details-actions">
                            <button className="details-action-btn">
                                <img src="/4855052.png" alt="Share" />
                                Share
                            </button>
                            <button
                                className="details-action-btn"
                                onClick={() => navigate(`/place/${place.id}/review`)}
                            >
                                <img src="/1250615.png" alt="Review" />
                                Review
                            </button>
                            <button
                                className={`details-save-btn ${isLiked ? 'saved' : ''}`}
                                onClick={handleSaveToggle}
                            >
                                <svg viewBox="0 0 32 32" width="18" height="18">
                                    <path d="M16 28c7-4.73 14-10 14-17a6.78 6.78 0 0 0-6.8-6.8c-2.21 0-4.41 1.21-5.53 3.14a1.2 1.2 0 0 1-2.33 0c-1.13-1.93-3.32-3.14-5.54-3.14A6.78 6.78 0 0 0 2 11c0 7 7 12.27 14 17z" fill={isLiked ? "red" : "rgba(0,0,0,0.6)"} stroke="white" strokeWidth="1.5" />
                                </svg>
                                {isLiked ? 'Saved' : 'Save'}
                            </button>
                        </div>
                    </div>

                    <div className="rating-row">
                        <span className="rating-num">{place.rating}</span>
                        <div className="bubbles-container">
                            {renderBubbles(place.rating)}
                        </div>
                        <span className="review-count">({place.reviewsCount} reviews)</span>
                    </div>
                </header>

                <div className="photo-grid">
                    <div className="grid-main">
                        <img src={place.photos[0]} alt="Main" />
                    </div>
                    <div className="grid-side">
                        <img src={place.photos[1] || place.photos[0]} alt="Side 1" />
                        <div className="more-photos-wrapper">
                            <img src={place.photos[2] || place.photos[0]} alt="Side 2" />
                            <span className="photo-label">See all {place.photos.length} photos</span>
                        </div>
                    </div>
                </div>

                <div className="details-layout">
                    <div className="info-column">
                        <section className="about">
                            <h2>About</h2>
                            <p>{place.description}</p>
                        </section>

                        <section className="amenities">
                            <h2>Amenities</h2>
                            <div className="amenities-list">
                                {place.amenities?.map((item, index) => (
                                    <div key={index} className="amenity">
                                        <span className="check-icon">✓</span> {item}
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                    <aside className="sticky-sidebar">
                        <div className="booking-card">
                            <div className="price-tag">
                                <span className="label">Price Range:</span>
                                <span className="value">{place.priceRange}</span>
                            </div>
                            <button className="cta-button" onClick={() => window.open(place.contact.website, '_blank')}>
                                Visit Official Website
                            </button>
                            <div className="contact-info">
                                <p><strong>Phone:</strong> {place.contact.phone}</p>
                                <p><strong>Hours:</strong> {place.workingHours}</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}

export default PlaceDetails;