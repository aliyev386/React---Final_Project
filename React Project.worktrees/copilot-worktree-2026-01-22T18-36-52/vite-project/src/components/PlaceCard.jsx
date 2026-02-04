import { useDispatch, useSelector } from "react-redux";
import { toggleLoginPopup, getId, toggleWishlist } from "../store/slices/placesSlice";
import LoginPopup from "./LoginPopup";
import { useNavigate } from "react-router";


function PlaceCard({ place, renderBubbles, isAdmin = false }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isUserLoggedIn, wishlist } = useSelector((state) => state.placesState);
    const handlePlaceClick = (id) => {
        if (!isAdmin) {
            dispatch(getId(id));
            navigate(`/place/${id}`);
        }
    }
    const isLiked = wishlist.includes(place.id);
    return (
        <div className="place-card">
            <div className="card-image-wrapper">
                <img src={place.photos[0]} alt={place.title} className="card-img" />

                {!isAdmin && (
                    <>
                        <button 
                            className="heart-button" 
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!isUserLoggedIn) {
                                    dispatch(toggleLoginPopup());
                                } else {
                                    dispatch(toggleWishlist(place.id));
                                }
                        }}>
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
                    </>
                )}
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
}

export default PlaceCard;