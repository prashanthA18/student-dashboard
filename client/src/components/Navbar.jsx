export default function Navbar({ currentPage }) {
    const pageTitles = {
        dashboard: 'Dashboard',
        board: 'Kanban Board',
        settings: 'Settings',
    };

    return (
        <header className="navbar">
            <div className="navbar-left">
                <h2 className="navbar-page-title">{pageTitles[currentPage] || 'Dashboard'}</h2>
                <div className="navbar-breadcrumb">
                    FocusGrid / <span>{pageTitles[currentPage]}</span>
                </div>
            </div>

            <div className="navbar-right">
                <div className="navbar-search">
                    <span>🔍</span>
                    <input type="text" placeholder="Search tasks..." />
                </div>
                <button className="navbar-icon-btn" title="Notifications">
                    🔔
                    <span className="badge"></span>
                </button>
                <button className="navbar-icon-btn" title="Messages">
                    💬
                </button>
            </div>
        </header>
    );
}
