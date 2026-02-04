import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../store/slices/placesSlice';
import '../AuthPages.css';

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const { registeredUsers } = useSelector((state) => state.placesState);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        const user = registeredUsers.find(u => u.email === email && u.password === password);

        if (user) {
            dispatch(loginSuccess(user));
            navigate('/');
        } else {
            alert("Hesab tapılmadı və ya şifrə yanlışdır! Qeydiyyat səhifəsinə yönləndirilirsiniz.");
            navigate('/signup');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <img src="logo.svg" alt="Tripadvisor" className="auth-logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}} />
                <h1>Welcome back.</h1>
                
                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="input-field">
                        <label>Email address</label>
                        <input type="email" placeholder="Email address" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="input-field">
                        <label>Password</label>
                        <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="auth-main-btn">Sign In</button>
                </form>

                <p className="auth-switch">
                    Not a member yet? <span onClick={() => navigate('/signup')}>Join now</span>
                </p>
            </div>
        </div>
    );
}

export default Login;