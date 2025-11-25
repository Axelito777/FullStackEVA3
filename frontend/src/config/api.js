// src/config/api.js
export const API_BASE_URL = 'http://localhost:8080/api';

// Helper para headers con autenticación
export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};