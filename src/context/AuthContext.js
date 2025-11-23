import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/api';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un usuario guardado al cargar
    const usuarioGuardado = localStorage.getItem('usuario');
    const token = localStorage.getItem('token');
    
    if (usuarioGuardado && token) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password });
      const { token, ...datosUsuario } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(datosUsuario));
      setUsuario(datosUsuario);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        mensaje: error.response?.data?.mensaje || 'Error al iniciar sesión'
      };
    }
  };

  // Nueva función para login con token de Google
  const loginWithToken = async (token) => {
    try {
      // Guardar el token
      localStorage.setItem('token', token);
      
      // Obtener datos del usuario con el token
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${API_URL}/api/auth/perfil`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      const datosUsuario = response.data;
      localStorage.setItem('usuario', JSON.stringify(datosUsuario));
      setUsuario(datosUsuario);
      
      return { success: true };
    } catch (error) {
      console.error('Error al obtener perfil:', error);
      localStorage.removeItem('token');
      return { success: false };
    }
  };

  const register = async (datos) => {
    try {
      const response = await authService.register(datos);
      const { token, ...datosUsuario } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(datosUsuario));
      setUsuario(datosUsuario);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        mensaje: error.response?.data?.mensaje || 'Error al registrarse'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  };

  const value = {
    usuario,
    login,
    loginWithToken,
    register,
    logout,
    loading,
    isAuthenticated: !!usuario
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};