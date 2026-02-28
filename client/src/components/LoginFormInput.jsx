export default function LoginFormInput({ 
    label, 
    type = "text", 
    value, 
    onChange, 
    placeholder, 
    disabled, 
    autoFocus,
    showEyeIcon = false 
}) {
    return (
        <div className="westud-input-group">
            <label>{label}</label>
            {showEyeIcon ? (
                <div className="westud-password-wrapper">
                    <input
                        type={type}
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        disabled={disabled}
                        autoFocus={autoFocus}
                    />
                    <span className="westud-eye-icon">👁</span>
                </div>
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    autoFocus={autoFocus}
                />
            )}
        </div>
    );
}
