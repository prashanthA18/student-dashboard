export default function LoginFormButtons({ 
    isSignup, 
    isLoading, 
    isFormValid, 
    onSubmit
}) {
    return (
        <div className="westud-buttons-container">
            <button 
                type="submit" 
                className="westud-btn westud-btn-black" 
                disabled={isLoading || !isFormValid}
                onClick={onSubmit}
            >
                {isLoading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Log In')}
            </button>

            <button 
                type="button" 
                className="westud-btn westud-btn-google" 
                disabled={isLoading}
                title="Google login coming soon"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.71 17.58V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4" />
                    <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.58C14.73 18.24 13.48 18.64 12 18.64C9.13 18.64 6.7 16.7 5.82 14.11H2.14V16.96C3.96 20.57 7.68 23 12 23Z" fill="#34A853" />
                    <path d="M5.82 14.11C5.6 13.43 5.47 12.73 5.47 12C5.47 11.27 5.6 10.57 5.82 9.89V7.04H2.14C1.38 8.54 0.95 10.22 0.95 12C0.95 13.78 1.38 15.46 2.14 16.96L5.82 14.11Z" fill="#FBBC05" />
                    <path d="M12 5.36C13.62 5.36 15.06 5.92 16.2 7L19.35 3.85C17.45 2.08 14.97 1 12 1C7.68 1 3.96 3.43 2.14 7.04L5.82 9.89C6.7 7.3 9.13 5.36 12 5.36Z" fill="#EA4335" />
                </svg>
                {isSignup ? 'Sign up with Google' : 'Log in with Google'}
            </button>
        </div>
    );
}
