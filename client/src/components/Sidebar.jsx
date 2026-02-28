export default function Sidebar({ boards, activeBoard, currentPage, onNavigate, onBoardSelect, currentUser, onLogout }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">⚡</div>
                <div className="sidebar-brand">
                    <h1>FocusGrid</h1>
                    <span>Project Management</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <div className="sidebar-section">
                    <div className="sidebar-section-title">Menu</div>
                    <div
                        className={`sidebar-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                        onClick={() => onNavigate('dashboard')}
                    >
                        <span className="sidebar-link-icon">📊</span>
                        <span>Dashboard</span>
                    </div>
                    <div
                        className={`sidebar-link ${currentPage === 'board' ? 'active' : ''}`}
                        onClick={() => onNavigate('board')}
                    >
                        <span className="sidebar-link-icon">📋</span>
                        <span>Boards</span>
                        <span className="sidebar-link-badge">{boards.length}</span>
                    </div>
                    <div
                        className={`sidebar-link ${currentPage === 'settings' ? 'active' : ''}`}
                        onClick={() => onNavigate('settings')}
                    >
                        <span className="sidebar-link-icon">⚙️</span>
                        <span>Settings</span>
                    </div>
                </div>

                <div className="sidebar-section">
                    <div className="sidebar-section-title">Your Boards</div>
                    {boards.map(b => (
                        <div
                            key={b.id}
                            className={`sidebar-board-item ${activeBoard === b.id ? 'active' : ''}`}
                            onClick={() => { onBoardSelect(b.id); onNavigate('board'); }}
                        >
                            <span className="sidebar-board-icon">{b.icon}</span>
                            <span>{b.name}</span>
                        </div>
                    ))}
                </div>
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-avatar">{currentUser?.avatar || '🧑‍💻'}</div>
                    <div className="sidebar-user-info">
                        <h4>{currentUser?.name || 'Guest'}</h4>
                        <span>{currentUser?.role || 'User'}</span>
                    </div>
                </div>
                <button
                    onClick={onLogout}
                    className="btn btn-danger"
                    style={{ marginTop: '16px', width: '100%', display: 'flex', justifyContent: 'center' }}
                >
                    Log Out
                </button>
            </div>
        </aside>
    );
}
