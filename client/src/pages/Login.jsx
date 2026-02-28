import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login({ api, onLogin }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showRedirectMsg, setShowRedirectMsg] = useState(false);

    useEffect(() => {
        if (location.state?.from) {
            setShowRedirectMsg(true);
            // Clear the state so the message doesn't persist forever on reload
            navigate('/login', { replace: true, state: {} });
        }
    }, [location, navigate]);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!username.trim() || (isSignup && !name.trim())) return;
        setLoading(true);
        setError('');

        try {
            const res = isSignup
                ? await api.signup({ username: username.trim(), name: name.trim() })
                : await api.login(username.trim());

            if (res.success) {
                localStorage.setItem('focusgrid_token', res.token);
                onLogin(res.user);
            } else {
                setError(res.error || (isSignup ? 'Signup failed' : 'Login failed'));
            }
        } catch (err) {
            setError('Network error. Please try again.');
        }
        setLoading(false);
    }

    async function handleGoogleLogin() {
        setLoading(true);
        setError('');
        try {
            const res = await api.loginWithGoogle();
            if (res.success) {
                localStorage.setItem('focusgrid_token', res.token);
                onLogin(res.user);
            } else {
                setError(res.error || 'Google login failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        }
        setLoading(false);
    }

    return (
        <div className="westud-login-wrapper">
            <div className="westud-login-container">
                <div className="westud-login-left">
                    {/* SVG Illustration mimicking the WeStud creative characters */}
                    <div className="westud-illustration">
                        <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                            {/* Purple block */}
                            <g className="westud-anim-purple" style={{ transformOrigin: '140px 175px' }}>
                                <rect x="100" y="50" width="80" height="250" fill="#6B38FB" />
                                <circle cx="145" cy="90" r="4" fill="#FFF" />
                                <circle cx="145" cy="90" r="1.5" fill="#000" />
                                <circle cx="165" cy="90" r="4" fill="#FFF" />
                                <circle cx="165" cy="90" r="1.5" fill="#000" />
                                <rect x="154" y="100" width="2" height="15" fill="#000" />
                            </g>

                            {/* Black block */}
                            <g className="westud-anim-black" style={{ transformOrigin: '181px 220px' }}>
                                <rect x="156" y="140" width="50" height="160" fill="#1B1B1D" />
                                <circle cx="180" cy="165" r="5" fill="#FFF" />
                                <circle cx="178" cy="165" r="2" fill="#000" />
                                <circle cx="195" cy="165" r="5" fill="#FFF" />
                                <circle cx="193" cy="165" r="2" fill="#000" />
                            </g>

                            {/* Orange circle character */}
                            <g className="westud-anim-orange" style={{ transformOrigin: '125px 300px' }}>
                                <path d="M 50 300 A 100 100 0 0 1 200 300 Z" fill="#F3732A" />
                                <circle cx="120" cy="255" r="4" fill="#000" />
                                <circle cx="165" cy="245" r="4" fill="#000" />
                                <path d="M 135 265 Q 145 275 155 265" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                            </g>

                            {/* Yellow blob character */}
                            <g className="westud-anim-yellow" style={{ transformOrigin: '230px 230px' }}>
                                <path d="M 190 300 L 190 230 A 40 40 0 0 1 270 230 L 270 300 Z" fill="#E9C40A" />
                                <circle cx="215" cy="240" r="3" fill="#000" />
                                <rect x="235" y="250" width="35" height="4" fill="#000" rx="2" transform="rotate(5, 235, 250)" />
                            </g>
                        </svg>
                    </div>
                </div>

                <div className="westud-login-right">
                    <div className="westud-login-form-container">
                        <div className="westud-logo">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L15 9H22L16.5 14L18 21L12 17L6 21L7.5 14L2 9H9L12 2Z" fill="#1C1C1C" />
                            </svg>
                        </div>

                        <h2 className="westud-title">{isSignup ? 'Create an account' : 'Welcome back!'}</h2>
                        <p className="westud-subtitle">{isSignup ? 'Please enter your details to sign up' : 'Please enter your details'}</p>

                        {showRedirectMsg && (
                            <div className="westud-redirect-msg">
                                Please sign in to access FocusGrid
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="westud-form">
                            {isSignup && (
                                <div className="westud-input-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        placeholder="Anna Smith"
                                        disabled={loading}
                                        autoFocus={isSignup}
                                    />
                                </div>
                            )}

                            <div className="westud-input-group">
                                <label>Email / Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    placeholder="anna@gmail.com"
                                    disabled={loading}
                                    autoFocus={!isSignup}
                                />
                            </div>

                            <div className="westud-input-group">
                                <label>Password</label>
                                <div className="westud-password-wrapper">
                                    <input
                                        type="password"
                                        placeholder="••••••••••••"
                                        disabled={loading}
                                    />
                                    <span className="westud-eye-icon">👁</span>
                                </div>
                            </div>

                            {error && <div className="westud-error">{error}</div>}

                            <div className="westud-form-actions">
                                {!isSignup && (
                                    <label className="westud-checkbox">
                                        <input type="checkbox" defaultChecked /> Remember for 30 days
                                    </label>
                                )}
                                {!isSignup && <a href="#" className="westud-forgot">Forgot password?</a>}
                            </div>

                            <button type="submit" className="westud-btn westud-btn-black" disabled={loading || !username.trim() || (isSignup && !name.trim())}>
                                {loading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Log In')}
                            </button>

                            <button type="button" className="westud-btn westud-btn-google" onClick={handleGoogleLogin}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.71 17.58V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4" />
                                    <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.58C14.73 18.24 13.48 18.64 12 18.64C9.13 18.64 6.7 16.7 5.82 14.11H2.14V16.96C3.96 20.57 7.68 23 12 23Z" fill="#34A853" />
                                    <path d="M5.82 14.11C5.6 13.43 5.47 12.73 5.47 12C5.47 11.27 5.6 10.57 5.82 9.89V7.04H2.14C1.38 8.54 0.95 10.22 0.95 12C0.95 13.78 1.38 15.46 2.14 16.96L5.82 14.11Z" fill="#FBBC05" />
                                    <path d="M12 5.36C13.62 5.36 15.06 5.92 16.2 7L19.35 3.85C17.45 2.08 14.97 1 12 1C7.68 1 3.96 3.43 2.14 7.04L5.82 9.89C6.7 7.3 9.13 5.36 12 5.36Z" fill="#EA4335" />
                                </svg>
                                {isSignup ? 'Sign up with Google' : 'Log in with Google'}
                            </button>

                            <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#666' }}>
                                {isSignup ? "Already have an account? " : "Don't have an account? "}
                                <span
                                    style={{ color: '#1A1A1A', fontWeight: 'bold', cursor: 'pointer' }}
                                    onClick={() => {
                                        setIsSignup(!isSignup);
                                        setError('');
                                    }}
                                >
                                    {isSignup ? "Log in" : "Sign up"}
                                </span>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
