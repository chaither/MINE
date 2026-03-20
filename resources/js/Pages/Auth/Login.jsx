import { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import '../../../css/architect-pos.css';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [pin, setPin] = useState('');

    const pinForm = useForm({
        pin: '',
    });

    const handlePinClick = (digit) => {
        if (pin.length < 4) {
            const newPin = pin + digit;
            setPin(newPin);
            if (newPin.length === 4) {
                // Auto-submit after 4 digits if desired, 
                // but let's stick to the manual submit for now or auto-fill
                pinForm.setData('pin', newPin);
            }
        }
    };

    const handlePinDelete = () => {
        setPin(pin.slice(0, -1));
        pinForm.setData('pin', pin.slice(0, -1));
    };

    const handlePinSubmit = () => {
        if (pin.length === 4) {
             pinForm.post(route('login.pin'), {
                onFinish: () => setPin(''),
            });
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="login-page">
            <Head title="System Access - Architect POS" />

            <div className="login-container">
                {/* Left Section */}
                <div className="left-section">
                    <div className="logo-container">
                        <div className="logo-box">
                            <img src="/images/logo.png" alt="Logo" />
                        </div>
                        <div className="logo-text">ARCHITECT POS</div>
                    </div>

                    <h1 className="system-title">System Access</h1>
                    <p className="system-desc">
                        Secure terminal entry for authorized personnel. Please enter your credentials or use the PIN pad to begin.
                    </p>

                    <div className="manager-override">
                        <h2 className="manager-label">Manager Override</h2>
                        <p className="manager-desc">Use for initial setup or administrative tasks.</p>

                        <form onSubmit={submit}>
                            <div className="form-group">
                                <label className="form-label">Username</label>
                                <div className="input-wrapper">
                                    <input
                                        type="email"
                                        className="input-field"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Enter username"
                                        autoComplete="username"
                                    />
                                    {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Password
                                    {canResetPassword && (
                                        <Link href={route('password.request')} className="forgot-link">
                                            Forgot Password?
                                        </Link>
                                    )}
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="password"
                                        className="input-field"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="........"
                                        autoComplete="current-password"
                                    />
                                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                                </div>
                            </div>

                            <button type="submit" className="btn-authorize" disabled={processing}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
                                </svg>
                                Authorize Access
                            </button>
                        </form>
                    </div>

                    <div className="status-footer">
                        <div className="status-item">
                            <span className="status-label">Terminal ID</span>
                            <span className="status-value">T01-NYC-882</span>
                        </div>
                        <div className="status-item">
                            <span className="status-label">System Status</span>
                            <span className="status-value online">
                                <span className="online-dot"></span>
                                Online & Secure
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="right-section">
                    <div className="login-card">
                        <h2 className="card-title">Quick Sign-In</h2>
                        
                        <div className="pin-display">
                            {[0, 1, 2, 3].map((index) => (
                                <div key={index} className={`pin-dot ${pin.length > index ? 'filled' : ''}`}>
                                    {pin.length > index ? '•' : ''}
                                </div>
                            ))}
                        </div>
                        {pinForm.errors.pin && <div className="text-red-500 text-xs mt-1 mb-2">{pinForm.errors.pin}</div>}
                        <p className="pin-instruction">Enter your 4-digit employee PIN code</p>

                        <div className="keypad">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <button key={num} onClick={() => handlePinClick(num.toString())} className="keypad-btn">
                                    {num}
                                </button>
                            ))}
                            <button onClick={handlePinDelete} className="keypad-btn delete">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM18 9l-6 6M12 9l6 6"/>
                                </svg>
                            </button>
                            <button onClick={() => handlePinClick('0')} className="keypad-btn">0</button>
                            <button onClick={handlePinSubmit} className="keypad-btn submit">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <footer className="global-footer">
                <div className="footer-links">
                    <a href="#">Help Center</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Contact Support</a>
                </div>
                <div className="version-info">V4.2.1-STABLE</div>
            </footer>
        </div>
    );
}
