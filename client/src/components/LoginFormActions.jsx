export default function LoginFormActions({ isSignup, isLoading, isFormValid }) {
    return (
        <div className="westud-form-actions">
            {!isSignup && (
                <>
                    <label className="westud-checkbox">
                        <input type="checkbox" defaultChecked /> Remember for 30 days
                    </label>
                    <a href="#" className="westud-forgot">Forgot password?</a>
                </>
            )}
        </div>
    );
}
