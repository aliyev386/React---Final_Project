import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Title from './Title';
import '../Review.css';
import { addReview } from '../store/slices/placesSlice';

function Review() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { places, user, isUserLoggedIn } = useSelector((state) => state.placesState);

  const place = places.find(p => String(p.id) === String(id));

  const [rating, setRating] = useState(0);
  const [travelDate, setTravelDate] = useState('');
  const [withWhom, setWithWhom] = useState('');
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [agree, setAgree] = useState(false);

  if (!place) {
    return (
      <>
        <Title />
        <div className="review-page">
          <div className="review-container">
            <p>Loading place...</p>
          </div>
        </div>
      </>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isUserLoggedIn || !user) {
      alert('Please sign in to submit a review.');
      return;
    }

    dispatch(addReview({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      placeId: place.id,
      userEmail: user.email,
      userName: `${user.firstName} ${user.lastName}`,
      rating,
      travelDate,
      withWhom,
      title,
      text,
      createdAt: new Date().toISOString(),
    }));

    alert('Thank you for your review!');
  };

  const travelGroups = ['Business', 'Couples', 'Family', 'Friends', 'Solo'];

  return (
    <>
      <Title />
      <div className="review-page">
        <div className="review-container">
          {/* Left side - place summary */}
          <aside className="review-side-card">
            <h2 className="review-side-title">Tell us, how was your visit?</h2>
            <div className="review-place-card">
              <img src={place.photos[0]} alt={place.title} className="review-place-image" />
              <div className="review-place-info">
                <p className="review-place-name">{place.title}</p>
                <p className="review-place-provider">{place.city}, Azerbaijan</p>
              </div>
            </div>
            <p className="review-side-help-text">
              Complete your first experience review to start earning a badge.
            </p>
          </aside>

          {/* Right side - form */}
          <main className="review-main">
            <form onSubmit={handleSubmit}>
              {/* Rating */}
              <section className="review-section">
                <h3 className="review-section-title">How would you rate your experience?</h3>
                <div className="review-rating-bubbles">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`review-bubble ${rating >= num ? 'active' : ''}`}
                      onClick={() => setRating(num)}
                    />
                  ))}
                </div>
              </section>

              {/* When did you go */}
              <section className="review-section">
                <h3 className="review-section-title">When did you go?</h3>
                <select
                  className="review-select"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                >
                  <option value="">Select month and year</option>
                  <option value="2026-01">January 2026</option>
                  <option value="2025-12">December 2025</option>
                  <option value="2025-11">November 2025</option>
                </select>
              </section>

              {/* With whom */}
              <section className="review-section">
                <h3 className="review-section-title">Who did you go with?</h3>
                <div className="review-chip-row">
                  {travelGroups.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`review-chip ${withWhom === g ? 'active' : ''}`}
                      onClick={() => setWithWhom(g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </section>

              {/* Write review */}
              <section className="review-section">
                <h3 className="review-section-title">Write your review</h3>
                <textarea
                  className="review-textarea"
                  placeholder="Share your experience..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={6}
                />
                <div className="review-char-count">
                  {text.length}/1000 max characters
                </div>
              </section>

              {/* Title */}
              <section className="review-section">
                <h3 className="review-section-title">Title your review</h3>
                <input
                  type="text"
                  className="review-input"
                  placeholder="Give us the gist of your experience"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </section>

              {/* Photos (static UI) */}
              <section className="review-section">
                <h3 className="review-section-title">Add some photos</h3>
                <p className="review-section-subtitle">Optional</p>
                <div className="review-photo-upload">
                  <div className="review-photo-placeholder">
                    Click to add photos
                  </div>
                </div>
              </section>

              {/* Agreement */}
              <section className="review-section review-agreement">
                <label className="review-checkbox-row">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                  />
                  <span>
                    I certify that this review is based on my own experience and is my genuine opinion of this
                    establishment and that I have no personal or business relationship with this establishment.
                  </span>
                </label>
              </section>

              <button
                type="submit"
                className="review-submit-btn"
                disabled={!rating || !text || !title || !agree}
              >
                Submit review
              </button>
            </form>
          </main>
        </div>
      </div>
    </>
  );
}

export default Review;

