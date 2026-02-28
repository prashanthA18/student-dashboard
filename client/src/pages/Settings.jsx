import { useState } from 'react';

export default function Settings() {
    const [settings, setSettings] = useState({
        notifications: true,
        emailDigest: false,
        compactMode: false,
        animations: true,
    });

    function toggle(key) {
        setSettings({ ...settings, [key]: !settings[key] });
    }

    return (
        <div className="settings-page">
            <h2>⚙️ Settings</h2>

            <div className="settings-card">
                <h3>👤 Profile</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '16px',
                        background: 'var(--gradient-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '28px',
                        boxShadow: 'var(--shadow-glow)',
                    }}>🧑‍💻</div>
                    <div>
                        <h4 style={{ fontSize: '18px', fontWeight: 700 }}>Prashant</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Full-Stack Developer</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>prashant@focusgrid.dev</p>
                    </div>
                </div>
            </div>

            <div className="settings-card">
                <h3>🔔 Notifications</h3>
                <div className="settings-row">
                    <div className="settings-row-label">
                        <h4>Push Notifications</h4>
                        <p>Receive notifications for task updates</p>
                    </div>
                    <div className={`toggle ${settings.notifications ? 'active' : ''}`} onClick={() => toggle('notifications')} />
                </div>
                <div className="settings-row">
                    <div className="settings-row-label">
                        <h4>Email Digest</h4>
                        <p>Daily summary of project activity</p>
                    </div>
                    <div className={`toggle ${settings.emailDigest ? 'active' : ''}`} onClick={() => toggle('emailDigest')} />
                </div>
            </div>

            <div className="settings-card">
                <h3>🎨 Appearance</h3>
                <div className="settings-row">
                    <div className="settings-row-label">
                        <h4>Compact Mode</h4>
                        <p>Reduce spacing and card sizes</p>
                    </div>
                    <div className={`toggle ${settings.compactMode ? 'active' : ''}`} onClick={() => toggle('compactMode')} />
                </div>
                <div className="settings-row">
                    <div className="settings-row-label">
                        <h4>Animations</h4>
                        <p>Enable smooth transitions and effects</p>
                    </div>
                    <div className={`toggle ${settings.animations ? 'active' : ''}`} onClick={() => toggle('animations')} />
                </div>
            </div>

            <div className="settings-card">
                <h3>ℹ️ About</h3>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                    <p><strong style={{ color: 'var(--text-primary)' }}>FocusGrid</strong> v1.0.0</p>
                    <p>A premium project management dashboard built with React, Node.js, and Express.</p>
                    <p style={{ marginTop: '8px', color: 'var(--text-muted)', fontSize: '12px' }}>
                        Built with ❤ using React 18 • Vite • Express • Recharts • @hello-pangea/dnd
                    </p>
                </div>
            </div>
        </div>
    );
}
