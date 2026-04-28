import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import StaffRoute from './components/StaffRoute';

// Lazy Loaded Pages
const Home = lazy(() => import('./pages/Home/Home'));
const Tickets = lazy(() => import('./pages/Tickets/Tickets'));
const Login = lazy(() => import('./pages/Login/Login'));
const Registro = lazy(() => import('./pages/Register/Register'));
const Perfil = lazy(() => import('./pages/Perfil/Perfil'));
const Galeria = lazy(() => import('./pages/Galeria/Galeria'));
const Scanner = lazy(() => import('./pages/Admin/Scanner/Scanner'));
const QuienesSomos = lazy(() => import('./pages/QuienesSomos/QuienesSomos'));

// Simple Loading Component
const PageLoading = () => (
  <div style={{
    height: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '20px',
    background: '#0a0a0a'
  }}>
    <div className="spinner" style={{
      width: '40px',
      height: '40px',
      border: '3px solid rgba(255, 71, 87, 0.1)',
      borderTopColor: '#ff4757',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}></div>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />

        <div style={{ minHeight: '80vh', paddingTop: '80px' }}>
          <Suspense fallback={<PageLoading />}>
            <Routes>
              {/* --- RUTAS PÚBLICAS --- */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/galeria" element={<Galeria />} />

              <Route path="/quienes-somos" element={<QuienesSomos />} />
              <Route path="/contacto" element={<div style={{ padding: '50px', textAlign: 'center' }}><h2>Ponte en contacto</h2></div>} />

              {/* --- RUTAS PRIVADAS (PROTEGIDAS) --- */}
              <Route
                path="/tickets"
                element={
                  <ProtectedRoute>
                    <Tickets />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/perfil"
                element={
                  <ProtectedRoute>
                    <Perfil />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/staff/scanner"
                element={
                  <StaffRoute>
                    <Scanner />
                  </StaffRoute>
                }
              />
            </Routes>
          </Suspense>
        </div>

        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;