import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AiChat from './components/AiChat';
import Dashboard from './pages/Dashboard';
import Board from './pages/Board';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { useApi } from './hooks/useApi';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ currentUser, children }) {
  const location = useLocation();
  if (!currentUser && !localStorage.getItem('focusgrid_token')) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function MainLayout({ boards, activeBoard, currentPage, setCurrentPage, setActiveBoard, currentUser, setCurrentUser, renderPage }) {
  return (
    <div className="app-layout">
      <Sidebar
        boards={boards}
        activeBoard={activeBoard}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onBoardSelect={setActiveBoard}
        currentUser={currentUser}
        onLogout={() => {
          localStorage.removeItem('focusgrid_token');
          setCurrentUser(null);
        }}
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
  const [currentUser, setCurrentUser] = useState(() => {
    // Attempt to hydrate user from token (basic decode or simply verifying token exists)
    // For a robust app, you'd hit a /me endpoint. For this demo, we'll just check if a token exists.
    return localStorage.getItem('focusgrid_token') ? { name: 'User', role: 'Returning' } : null;
  });
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeBoard, setActiveBoard] = useState('b1');
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    if (currentUser) {
      api.fetchBoards().then(setBoards);
    }
  }, [currentUser]);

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

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          currentUser ? <Navigate to="/dashboard" replace /> : <Login api={api} onLogin={setCurrentUser} />
        } />
        <Route path="/*" element={
          <ProtectedRoute currentUser={currentUser}>
            <MainLayout
              boards={boards}
              activeBoard={activeBoard}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              setActiveBoard={setActiveBoard}
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              renderPage={renderPage}
            />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
