
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { placesFetch, getSearchValue, getId } from "../store/slices/placesSlice";
import { useNavigate } from "react-router";
import Title from "./Title";
import PlaceCard from "./PlaceCard";
import Foundation from "./Foundation";
import LoginPopup from "./LoginPopup";
function Body() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    const { places, loading, searchValue } = useSelector((state) => state.placesState);

    const scroll = (direction) => {
        const { current } = scrollRef;
        const scrollAmount = 300;
        if (direction === 'left') {
            current.scrollLeft -= scrollAmount;
        } else {
            current.scrollLeft += scrollAmount;
        }
    };
    useEffect(() => {
        dispatch(placesFetch());
    }, [dispatch]);
    const handlePlaceClick = (id) => {
        dispatch(getId(id));
        navigate(`/place/${id}`);
    }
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
    const tabs = [
        { id: 'all', label: 'Search All', iconSrc: '19024890.png', title: 'Where to?', placeholder: 'Places to go, things to do, hotels...' },
        { id: 'hotel', label: 'Hotels', iconSrc: '3060178.png', title: 'Stay somewhere great', placeholder: 'Hotel name or destination' },
        { id: 'things', categories: ['museum', 'nature', 'attraction', 'shopping'], label: 'Things to Do', iconSrc: '2951086.png', title: 'Do something fun', placeholder: 'Attraction, activity or destination' },
        { id: 'restaurant', label: 'Restaurants', iconSrc: '685301.png', title: 'Find places to eat', placeholder: 'Restaurant or destination' },
        { id: 'cafe', label: 'Cafe', iconSrc: '10393670.png', title: 'Find the best cafe', placeholder: 'Destination or cafe line' },
    ];

    const [activeTab, setActiveTab] = useState(tabs[0]);
    useEffect(() => {
        dispatch(placesFetch());
    }, [dispatch]);
    const filteredPlaces = places.filter(place => {
        const matchesTab =
            activeTab.id === 'all'
                ? true
                : activeTab.categories
                    ? activeTab.categories.includes(place.category)
                    : place.category === activeTab.id;
        const matchesSearch = place.title
            .toLowerCase()
            .split(' ')
            .some(word => word.startsWith(searchValue.toLowerCase()));
        return matchesTab && matchesSearch;
    });
    return (
        <>
            <Title />
            <div className="main-container">
                <h1 className="main-title">{activeTab.title}</h1>
                <div className="nav-container">
                    {tabs.map((tab) => (
                        <div key={tab.id} className={`nav-item ${activeTab.id === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                            <img src={tab.iconSrc} alt={tab.label} className="tab-icon-png" />
                            <span className="text">{tab.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="search-bar-wrapper">
                <div className="search-input-container">
                    <img src="search.png" alt="search" className="input-search-icon" />
                    <input
                        type="text"
                        placeholder={activeTab.placeholder}
                        className="search-input"
                        value={searchValue}
                        onChange={(e) => dispatch(getSearchValue(e.target.value))}
                    />
                    <button className="search-button">Search</button>
                    {searchValue.length > 0 && (
                        <div className="search-dropdown">
                            <button className="filter-button" onClick={() => navigate('/filter')}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="3" y1="12" x2="21" y2="12"></line>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <line x1="3" y1="18" x2="21" y2="18"></line>
                                </svg>
                                Filter
                            </button>
                            {filteredPlaces.length > 0 ? (
                                filteredPlaces.map((place) => (
                                    <div key={place.id} className="search-result-item" onClick={() => handlePlaceClick(place.id)}>
                                        <img src={place.photos[0]} alt="" className="res-img" />
                                        <div className="res-info">
                                            <div className="res-title">{place.title}</div>
                                            <div className="res-subtitle">{place.city}, Azerbaijan</div>
                                        </div>
                                    </div>))) : (
                                <div className="no-result">Not found...</div>)}
                        </div>
                    )}
                </div>
            </div>

            <div className="mainIntroducting">
                <div className="introducting">
                    <img src="introImg.png" alt="" className="img" />
                    <div className="txtAndBtn">
                        <img src="b8883623.svg" alt="" className="titleImg" />
                        <h1>Introducing <br /> Tripadvisor <br /> Rewards</h1>
                        <h2>It pays to plan, book, and share. <br /> Join now for $30 off Things to Do.</h2>
                        <button className="btn">Learn more</button>

                    </div>
                </div>
            </div>

            <div className="places-section">
                <div className="section-header">
                    <h2>Explore experiences near Baku</h2>
                    <p>Can't-miss picks near you</p>
                </div>

                <div className="slider-wrapper">
                    <button className="arrow-btn prev" onClick={() => scroll('left')}>❮</button>
                    <div className="cards-viewport" ref={scrollRef}>
                        {places.map((place) => (
                            <PlaceCard key={place.id} place={place} renderBubbles={renderBubbles} />
                        ))}
                    </div>
                    <button className="arrow-btn next" onClick={() => scroll('right')}>❯</button>
                </div>
            </div>
            <div>
                <Foundation/>
            </div>
            <LoginPopup/>


        </>
    )
}

export default Body
