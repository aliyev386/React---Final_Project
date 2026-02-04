import React from 'react';
import './Footer.css';

function Footer() {
    return (
        <footer className="tripadviso-footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-column">
                        <h4>About TravelHub</h4>
                        <ul>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#company">Company News</a></li>
                            <li><a href="#careers">Careers</a></li>
                            <li><a href="#press">Press Center</a></li>
                            <li><a href="#blogs">Blogs</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#help">Help Center</a></li>
                            <li><a href="#contact">Contact Us</a></li>
                            <li><a href="#safety">Safety & Security</a></li>
                            <li><a href="#community">Community Guidelines</a></li>
                            <li><a href="#faq">FAQ</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>For Partners</h4>
                        <ul>
                            <li><a href="#partnerships">Partnerships</a></li>
                            <li><a href="#business">Business Solutions</a></li>
                            <li><a href="#restaurant">Add Your Restaurant</a></li>
                            <li><a href="#hotel">Manage Your Hotel</a></li>
                            <li><a href="#advertise">Advertise With Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Legal</h4>
                        <ul>
                            <li><a href="#privacy">Privacy Policy</a></li>
                            <li><a href="#terms">Terms of Service</a></li>
                            <li><a href="#cookies">Cookie Settings</a></li>
                            <li><a href="#disclaimer">Disclaimer</a></li>
                            <li><a href="#accessibility">Accessibility</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Connect With Us</h4>
                        <div className="social-links">
                            <a href="#facebook" className="social-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.7 10h-2.64v8.05h-2.77V12h-1.9v-2.35h1.9V7.7c0-1.92 1.22-2.97 2.9-2.97.82 0 1.53.06 1.73.09v2h-1.19c-.93 0-1.11.44-1.11 1.09v1.43h2.21l-.29 2.35z"/>
                                </svg>
                            </a>
                            <a href="#twitter" className="social-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.7 5.02-3.99 8.99-1.48 1.83-3.44 2.75-5.64 2.75-1.12 0-2.16-.33-3.03-.95.77.09 1.54-.13 2.19-.67.85-.71.99-1.78.87-2.38-.81.19-1.69-.22-1.95-1.12.24.04.49.02.74-.08-.93-.23-1.94-.82-2.05-2.11.27.15.57.25.9.27-.99-.66-1.33-2.12-.72-3.15 1.45 1.78 3.41 2.92 5.74 3.04-.3-1.19.31-2.62 1.4-3.27.79-.47 1.92-.52 2.65.19.48-.09.94-.28 1.35-.54-.14.46-.48.85-.88 1.08.38-.05.74-.16 1.08-.32-.27.42-.63.78-1.04 1.06z"/>
                                </svg>
                            </a>
                            <a href="#instagram" className="social-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                                </svg>
                            </a>
                            <a href="#youtube" className="social-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9l-5.5-3.5v7l5.5-3.5z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 TravelHub. All rights reserved.</p>
                    <p>Your trusted travel companion for exploring amazing places around the world.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
