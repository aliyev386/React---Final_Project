import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/slices/placesSlice';
import '../AuthPages.css';

function SignUp() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = (e) => {
        e.preventDefault();
        const newUser = { firstName, lastName, email, password };
        dispatch(registerUser(newUser));
        navigate('/login'); 
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <img src="logo.svg" alt="Tripadvisor" className="auth-logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}} />
                <h1>Join Tripadvisor</h1>
                <p className="subtitle">Save your favorite travel ideas and see them on a map.</p>

                <form className="auth-form" onSubmit={handleSignUp}>
                    <div className="name-group">
                        <div className="input-field">
                            <label>First name</label>
                            <input type="text" placeholder="First name" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                        </div>
                        <div className="input-field">
                            <label>Last name</label>
                            <input type="text" placeholder="Last name" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
                        </div>
                    </div>
                    <div className="input-field">
                        <label>Email address</label>
                        <input type="email" placeholder="Email address" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="input-field">
                        <label>Password</label>
                        <input type="password" placeholder="Create a password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="auth-main-btn">Join Now</button>
                </form>

                <p className="auth-switch">
                    Already a member? <span onClick={() => navigate('/login')}>Sign In</span>
                </p>
            </div>
        </div>
    );
}

export default SignUp;