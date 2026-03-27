import { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import ThemeToggle from '@/Components/ThemeToggle';
import '../../../css/architect-pos.css';

export default function Login({ status, canResetPassword }) {
    const [loginMode, setLoginMode] = useState('credentials'); // 'credentials' or 'pin'
    const [pin, setPin] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const pinForm = useForm({
        pin: '',
    });

    const handlePinClick = (digit) => {
        if (pin.length < 4) {
            const newPin = pin + digit;
            setPin(newPin);
            
            if (newPin.length === 4) {
                // Auto-submit when PIN reaches 4 digits
                pinForm.setData('pin', newPin);
            }
        }
    };

    // Use an effect to auto-submit when pinForm.data.pin reaches 4 digits
    useEffect(() => {
        if (pinForm.data.pin.length === 4) {
            pinForm.post(route('login.pin'), {
                onFinish: () => {
                    setPin('');
                    pinForm.reset();
                },
                onError: () => {
                   // Handle error if needed
                }
            });
        }
    }, [pinForm.data.pin]);

    const handlePinDelete = () => {
        const newPin = pin.slice(0, -1);
        setPin(newPin);
        pinForm.setData('pin', newPin);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="login-page transition-colors duration-300">
            <div className="absolute top-4 right-4 z-50">
                <ThemeToggle />
            </div>
            <Head title="System Access - Architect POS" />

            <div className="login-container animate-in fade-in duration-700 max-w-md mx-auto">
                <div className="login-card w-full">
                    <div className="logo-container mb-8 justify-center">
                        <div className="logo-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                <line x1="3" y1="9" x2="21" y2="9" />
                                <line x1="9" y1="21" x2="9" y2="9" />
                            </svg>
                        </div>
                        <div className="logo-text">ARCHITECT POS</div>
                    </div>

                    <h1 className="card-title text-center text-2xl mb-2">System Access</h1>
                    <p className="system-desc text-center mb-8 px-4">
                        {loginMode === 'credentials' 
                            ? 'Enter your credentials to access the manager dashboard.' 
                            : 'Enter your 4-digit employee PIN code to begin.'}
                    </p>

                    {loginMode === 'credentials' ? (
                        <form onSubmit={submit} className="credential-form">
                            <div className="form-group mb-4">
                                <label className="form-label">Username</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={data.username}
                                        onChange={(e) => setData('username', e.target.value)}
                                        placeholder="Operator ID"
                                        autoComplete="username"
                                        required
                                    />
                                    {errors.username && <div className="text-red-500 text-xs mt-1">{errors.username}</div>}
                                </div>
                            </div>

                            <div className="form-group mb-6">
                                <label className="form-label">
                                    Password
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="password"
                                        className="input-field"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="........"
                                        autoComplete="current-password"
                                        required
                                    />
                                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                                </div>
                            </div>

                            <button type="submit" className="btn-authorize w-full bg-primary-blue text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary-dark transition-all" disabled={processing}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
                                </svg>
                                Authorize Access
                            </button>
                        </form>
                    ) : (
                        <div className="pin-mode-content">
                            <div className="pin-display flex justify-center gap-4 mb-8 h-10">
                                {[0, 1, 2, 3].map((index) => (
                                    <div 
                                        key={index} 
                                        className={`pin-dot ${pin.length > index ? 'filled' : ''}`}
                                    ></div>
                                ))}
                            </div>
                            
                            {pinForm.errors.pin && <div className="text-red-500 text-center text-sm mb-4">{pinForm.errors.pin}</div>}

                            <div className="keypad grid grid-cols-3 gap-4 max-w-[280px] mx-auto">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                    <button 
                                        key={num} 
                                        onClick={() => handlePinClick(num.toString())} 
                                        className="keypad-btn h-16 w-16 text-xl font-bold flex items-center justify-center rounded-xl bg-bg-light hover:bg-border-light transition-all active:scale-95"
                                    >
                                        {num}
                                    </button>
                                ))}
                                <div className="flex items-center justify-center">
                                    {/* Placeholder to keep 0 centered or other button */}
                                </div>
                                <button 
                                    onClick={() => handlePinClick('0')} 
                                    className="keypad-btn h-16 w-16 text-xl font-bold flex items-center justify-center rounded-xl bg-bg-light hover:bg-border-light transition-all active:scale-95"
                                >
                                    0
                                </button>
                                <button 
                                    onClick={handlePinDelete} 
                                    className="keypad-btn h-16 w-16 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-all active:scale-95"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM18 9l-6 6M12 9l6 6"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 pt-6 border-t border-border-light text-center">
                        {loginMode === 'credentials' ? (
                            <button 
                                onClick={() => setLoginMode('pin')} 
                                className="text-primary-blue font-semibold hover:underline flex items-center justify-center gap-2 mx-auto"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                                </svg>
                                Use PIN code instead
                            </button>
                        ) : (
                            <button 
                                onClick={() => setLoginMode('credentials')} 
                                className="text-primary-blue font-semibold hover:underline flex items-center justify-center gap-2 mx-auto"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                                Use Credentials instead
                            </button>
                        )}
                    </div>
                </div>

                <div className="status-footer mt-8 flex justify-center gap-8 text-xs text-text-muted">
                    <div className="status-item flex items-center gap-1">
                        <span className="font-bold">Terminal ID:</span>
                        <span>T01-NYC-882</span>
                    </div>
                    <div className="status-item flex items-center gap-1">
                        <span className="font-bold">System Status:</span>
                        <span className="flex items-center gap-1 text-success-mint">
                             <span className="w-2 h-2 rounded-full bg-success-mint animate-pulse"></span>
                             Secure
                        </span>
                    </div>
                </div>
            </div>

            <footer className="global-footer fixed bottom-4 w-full text-center text-xs text-text-muted opacity-50">
                <div className="flex justify-center gap-4 mb-2">
                    <a href="#" className="hover:text-primary-blue transition-colors">Help Center</a>
                    <span>•</span>
                    <a href="#" className="hover:text-primary-blue transition-colors">Privacy</a>
                    <span>•</span>
                    <a href="#" className="hover:text-primary-blue transition-colors">Support</a>
                </div>
                <div>ARCHITECT POS V4.2.1-STABLE</div>
            </footer>
        </div>
    );
}
