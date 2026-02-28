import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SmartLoginForm from '../components/SmartLoginForm';
import LoginIllustration from '../components/LoginIllustration';

export default function Login({ onLogin }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showRedirectMsg, setShowRedirectMsg] = useState(false);

    useEffect(() => {
        if (location.state?.from) {
            setShowRedirectMsg(true);
            navigate('/login', { replace: true, state: {} });
        }
    }, [location, navigate]);

    const handleSubmit = async (formData) => {
        const { name, username, isSignup } = formData;
        
        setLoading(true);
        setError('');

        try {
            const result = await onLogin({
                name,
                username,
                isSignup
            });

            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error || (isSignup ? 'Signup failed' : 'Login failed'));
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="westud-login-wrapper">
            <div className="westud-login-container">
                <div className="westud-login-left">
                    <LoginIllustration />
                </div>

                <div className="westud-login-right">
                    <SmartLoginForm
                        loading={loading}
                        error={error}
                        onSubmit={handleSubmit}
                        showRedirectMsg={showRedirectMsg}
                    />
                </div>
            </div>
        </div>
    );
}
