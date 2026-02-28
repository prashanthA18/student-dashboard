import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AiChat from './components/AiChat';
import Dashboard from './pages/Dashboard';
import Board from './pages/Board';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { useApi } from './hooks/useApi';
import { useAuth } from './hooks/useAuth';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ currentUser, isLoading, children }) {
  const location = useLocation();
  
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading...
      </div>
    );
  }
  
  if (!currentUser && !localStorage.getItem('focusgrid_token')) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function MainLayout({ boards, activeBoard, currentPage, setCurrentPage, setActiveBoard, currentUser, onLogout, renderPage }) {
  return (
    <div className="app-layout">
      <Sidebar
        boards={boards}
        activeBoard={activeBoard}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onBoardSelect={setActiveBoard}
        currentUser={currentUser}
        onLogout={onLogout}
      />
      <div className="main-area">
        <Navbar currentPage={currentPage} currentUser={currentUser} />
        <main className="main-content">
          {renderPage()}
        </main>
      </div>
      <AiChat />
    </div>
  );
}

function App() {
  const api = useApi();
  const { user, isLoading, login, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeBoard, setActiveBoard] = useState('b1');
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    if (user) {
      api.fetchBoards().then(setBoards);
    }
  }, [user]);

  function renderPage() {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard api={api} />;
      case 'board':
        return <Board api={api} boardId={activeBoard} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard api={api} />;
    }
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          isLoading ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              fontSize: '18px',
              color: '#666'
            }}>
              Loading...
            </div>
          ) : user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login api={api} onLogin={login} />
          )
        } />
        <Route path="/*" element={
          <ProtectedRoute currentUser={user} isLoading={isLoading}>
            <MainLayout
              boards={boards}
              activeBoard={activeBoard}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              setActiveBoard={setActiveBoard}
              currentUser={user}
              onLogout={handleLogout}
              renderPage={renderPage}
            />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
