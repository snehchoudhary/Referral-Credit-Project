import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import useAuthStore from './stores/useAuthStore';
import ProtectedRoute from './components/privateRoute';

function Landing() {
  const container = {
    maxWidth: '500px',
    margin: '80px auto',
    padding: '35px',
    textAlign: 'center',
    backgroundColor: '#fff',
    borderRadius: '14px',
    boxShadow: '0 4px 26px rgba(0,0,0,0.18)',
    fontFamily: 'Arial, sans-serif'
  };

  const title = {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '10px'
  };

  const subtitle = {
    fontSize: '16px',
    color: '#444',
    marginBottom: '25px'
  };

  const btn = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
    marginRight: '15px',
    backgroundColor: '#1e293b',
    color: 'white',
    transition: '0.3s'
  };

  const btnHover = {
    backgroundColor: '#0f172a'
  };

  return (
    <div style={container}>
      <h1 style={title}>Welcome to FileSure</h1>
      <p style={subtitle}>Please login or register to continue</p>

      <div>
        <Link to="/login">
          <button
            style={btn}
            onMouseOver={e => e.target.style.backgroundColor = btnHover.backgroundColor}
            onMouseOut={e => e.target.style.backgroundColor = btn.backgroundColor}
          >
            Login
          </button>
        </Link>

        <Link to="/register">
          <button
            style={{ ...btn, marginRight: 0 }}
            onMouseOver={e => e.target.style.backgroundColor = btnHover.backgroundColor}
            onMouseOut={e => e.target.style.backgroundColor = btn.backgroundColor}
          >
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const token = useAuthStore(state => state.token);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" /> : <Landing />}
        />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}




