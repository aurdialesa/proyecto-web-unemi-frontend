import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();
  const [procesando, setProcesando] = useState(true);

  useEffect(() => {
    const procesarToken = async () => {
      const token = searchParams.get('token');
      
      if (token) {
        // Guardar token y obtener datos del usuario
        const resultado = await loginWithToken(token);
        
        if (resultado.success) {
          // Usar replace para que no pueda volver atrás
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login', { replace: true });
        }
      } else {
        // Si no hay token, volver al login
        navigate('/login', { replace: true });
      }
      
      setProcesando(false);
    };

    procesarToken();
  }, [searchParams, navigate, loginWithToken]);

  if (!procesando) {
    return null;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Iniciando sesión...</h2>
        <p>Por favor espera un momento</p>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <div className="loading">Cargando...</div>
        </div>
      </div>
    </div>
  );
}

export default AuthCallback;