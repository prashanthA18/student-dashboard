import { useState } from 'react';
import LoginFormInput from './LoginFormInput';
import LoginFormActions from './LoginFormActions';
import LoginFormButtons from './LoginFormButtons';
import LoginFormToggle from './LoginFormToggle';

export default function LoginForm({ 
    isSignup, 
    onSignupToggle, 
    loading, 
    error, 
    onSubmit, 
    showRedirectMsg 
}) {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');

    const isFormValid = username.trim() && (!isSignup || name.trim());

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isFormValid) return;
        
        onSubmit({
            name: name.trim(),
            username: username.trim(),
            isSignup
        });
    };

    const handleToggle = () => {
        setName('');
        setUsername('');
        onSignupToggle();
    };

    return (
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
                {/* Full Name Input - Only shown for signup */}
                {isSignup && (
                    <LoginFormInput
                        label="Full Name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Anna Smith"
                        disabled={loading}
                        autoFocus={isSignup}
                    />
                )}

                {/* Email/Username Input */}
                <LoginFormInput
                    label="Email / Username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="anna@gmail.com"
                    disabled={loading}
                    autoFocus={!isSignup}
                />

                {/* Password Input */}
                <LoginFormInput
                    label="Password"
                    type="password"
                    placeholder="••••••••••••"
                    disabled={loading}
                    showEyeIcon={true}
                />

                {/* Error Display */}
                {error && <div className="westud-error">{error}</div>}

                {/* Form Actions */}
                <LoginFormActions 
                    isSignup={isSignup}
                    isLoading={loading}
                    isFormValid={isFormValid}
                />

                {/* Submit and Google Login Buttons */}
                <LoginFormButtons
                    isSignup={isSignup}
                    isLoading={loading}
                    isFormValid={isFormValid}
                    onSubmit={handleSubmit}
                />

                {/* Toggle between Login and Signup */}
                <LoginFormToggle 
                    isSignup={isSignup}
                    onToggle={handleToggle}
                />
            </form>
        </div>
    );
}
