import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore';

export default function ProtectedRoute({ children }) {
  const token = useAuthStore(state => state.token);

  // If token exists, render children, otherwise redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

