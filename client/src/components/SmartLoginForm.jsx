import { useState } from 'react';
import LoginFormInput from './LoginFormInput';
import LoginFormButtons from './LoginFormButtons';

export default function SmartLoginForm({ 
    loading, 
    error, 
    onSubmit, 
    showRedirectMsg 
}) {
    const [step, setStep] = useState('username'); // 'username', 'login', 'signup'
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [userExists, setUserExists] = useState(false);
    const [checkingUsername, setCheckingUsername] = useState(false);

    const handleCheckUsername = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;

        setCheckingUsername(true);
        try {
            const res = await fetch('http://localhost:5000/api/auth/check-username', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: username.trim() })
            });
            const data = await res.json();
            
            if (data.exists) {
                setUserExists(true);
                setStep('login');
            } else {
                setUserExists(false);
                setStep('signup');
            }
        } catch (err) {
            console.error('Error checking username:', err);
        } finally {
            setCheckingUsername(false);
        }
    };

    const handleGoogleLogin = async () => {
        setCheckingUsername(true);
        try {
            const res = await fetch('http://localhost:5000/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: 'google_user@gmail.com' })
            });
            const data = await res.json();

            if (data.success) {
                // Store token directly for Google login
                localStorage.setItem('focusgrid_token', data.token);
                // Redirect to dashboard - the app will verify the session
                // Use window.location for full page reload to trigger useAuth verification
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 500);
            } else {
                console.error('Google login failed:', data.error);
                setCheckingUsername(false);
            }
        } catch (err) {
            console.error('Error with Google login:', err);
            setCheckingUsername(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (step === 'username') {
            handleCheckUsername(e);
            return;
        }

        if (step === 'login' && username.trim()) {
            onSubmit({
                username: username.trim(),
                name: '',
                isSignup: false
            });
        } else if (step === 'signup' && username.trim() && name.trim()) {
            onSubmit({
                username: username.trim(),
                name: name.trim(),
                isSignup: true
            });
        }
    };

    const handleBack = () => {
        setStep('username');
        setName('');
        setUserExists(false);
    };

    return (
        <div className="westud-login-form-container">
            <div className="westud-logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15 9H22L16.5 14L18 21L12 17L6 21L7.5 14L2 9H9L12 2Z" fill="#1C1C1C" />
                </svg>
            </div>

            {step === 'username' && (
                <>
                    <h2 className="westud-title">Welcome to FocusGrid!</h2>
                    <p className="westud-subtitle">Enter your username or create a new account</p>

                    {showRedirectMsg && (
                        <div className="westud-redirect-msg">
                            Please sign in to access FocusGrid
                        </div>
                    )}

                    <form onSubmit={handleCheckUsername} className="westud-form">
                        <LoginFormInput
                            label="Username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            disabled={loading || checkingUsername}
                            autoFocus={true}
                        />

                        {error && <div className="westud-error">{error}</div>}

                        <button 
                            type="submit" 
                            className="westud-btn westud-btn-black"
                            disabled={loading || checkingUsername || !username.trim()}
                            style={{ marginTop: '16px' }}
                        >
                            {checkingUsername ? 'Checking...' : 'Continue'}
                        </button>

                        <button 
                            type="button" 
                            className="westud-btn westud-btn-google"
                            onClick={handleGoogleLogin}
                            disabled={loading || checkingUsername}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.71 17.58V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4" />
                                <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.58C14.73 18.24 13.48 18.64 12 18.64C9.13 18.64 6.7 16.7 5.82 14.11H2.14V16.96C3.96 20.57 7.68 23 12 23Z" fill="#34A853" />
                                <path d="M5.82 14.11C5.6 13.43 5.47 12.73 5.47 12C5.47 11.27 5.6 10.57 5.82 9.89V7.04H2.14C1.38 8.54 0.95 10.22 0.95 12C0.95 13.78 1.38 15.46 2.14 16.96L5.82 14.11Z" fill="#FBBC05" />
                                <path d="M12 5.36C13.62 5.36 15.06 5.92 16.2 7L19.35 3.85C17.45 2.08 14.97 1 12 1C7.68 1 3.96 3.43 2.14 7.04L5.82 9.89C6.7 7.3 9.13 5.36 12 5.36Z" fill="#EA4335" />
                            </svg>
                            Sign in with Google
                        </button>
                    </form>
                </>
            )}

            {step === 'login' && (
                <>
                    <h2 className="westud-title">Welcome back!</h2>
                    <p className="westud-subtitle">Sign in to your account</p>

                    <form onSubmit={handleSubmit} className="westud-form">
                        <LoginFormInput
                            label="Username"
                            type="text"
                            value={username}
                            disabled={true}
                            placeholder="username"
                        />

                        <LoginFormInput
                            label="Password"
                            type="password"
                            placeholder="••••••••••••"
                            disabled={loading}
                            showEyeIcon={true}
                            autoFocus={true}
                        />

                        {error && <div className="westud-error">{error}</div>}

                        <div style={{ marginTop: '16px' }}>
                            <button 
                                type="submit" 
                                className="westud-btn westud-btn-black"
                                disabled={loading}
                                style={{ marginBottom: '10px' }}
                            >
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>

                            <button 
                                type="button"
                                className="westud-btn westud-btn-secondary"
                                onClick={handleBack}
                                disabled={loading}
                            >
                                Back
                            </button>
                        </div>
                    </form>
                </>
            )}

            {step === 'signup' && (
                <>
                    <h2 className="westud-title">Create an account</h2>
                    <p className="westud-subtitle">Sign up to get started</p>

                    <form onSubmit={handleSubmit} className="westud-form">
                        <LoginFormInput
                            label="Username"
                            type="text"
                            value={username}
                            disabled={true}
                            placeholder="username"
                        />

                        <LoginFormInput
                            label="Full Name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            disabled={loading}
                            autoFocus={true}
                        />

                        <LoginFormInput
                            label="Password"
                            type="password"
                            placeholder="••••••••••••"
                            disabled={loading}
                            showEyeIcon={true}
                        />

                        {error && <div className="westud-error">{error}</div>}

                        <div style={{ marginTop: '16px' }}>
                            <button 
                                type="submit" 
                                className="westud-btn westud-btn-black"
                                disabled={loading || !name.trim()}
                                style={{ marginBottom: '10px' }}
                            >
                                {loading ? 'Creating account...' : 'Create Account'}
                            </button>

                            <button 
                                type="button"
                                className="westud-btn westud-btn-secondary"
                                onClick={handleBack}
                                disabled={loading}
                            >
                                Back
                            </button>
                        </div>
                    </form>
                </>
            )}
        </div>
    );
}
