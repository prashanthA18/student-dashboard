export default function LoginFormToggle({ isSignup, onToggle }) {
    return (
        <div className="westud-form-toggle">
            <span>{isSignup ? "Already have an account? " : "Don't have an account? "}</span>
            <button 
                type="button"
                onClick={onToggle}
                className="westud-toggle-button"
            >
                {isSignup ? "Log in" : "Sign up"}
            </button>
        </div>
    );
}
