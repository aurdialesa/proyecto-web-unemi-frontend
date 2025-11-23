import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const { usuario } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>¡Bienvenido, {usuario?.nombre}! 👋</h1>
        <p>Panel de Control - Proyecto Web UNEMI</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon">👤</div>
          <h3>Mi Perfil</h3>
          <div className="card-info">
            <p><strong>Nombre:</strong> {usuario?.nombre}</p>
            <p><strong>Email:</strong> {usuario?.email}</p>
            <p><strong>Rol:</strong> {usuario?.rol}</p>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">👥</div>
          <h3>Gestión de Usuarios</h3>
          <p className="card-description">
            Ver, editar y administrar todos los usuarios del sistema
          </p>
          <Link to="/usuarios" className="card-btn">
            Ver Usuarios
          </Link>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">📊</div>
          <h3>Estadísticas</h3>
          <p className="card-description">
            Sistema de autenticación JWT implementado correctamente
          </p>
          <div className="stats">
            <span className="stat-badge success">✓ MongoDB</span>
            <span className="stat-badge success">✓ JWT Auth</span>
            <span className="stat-badge success">✓ CRUD</span>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">🚀</div>
          <h3>Información del Proyecto</h3>
          <p className="card-description">
            Práctica 4 - Desarrollo Web UNEMI
          </p>
          <ul className="feature-list">
            <li>✓ Autenticación con JWT</li>
            <li>✓ CRUD Completo en MongoDB</li>
            <li>✓ OAuth con Google</li>
            <li>✓ Rutas Protegidas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;