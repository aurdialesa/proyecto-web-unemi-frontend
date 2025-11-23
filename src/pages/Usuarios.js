import React, { useState, useEffect } from 'react';
import { usuarioService } from '../services/api';
import './Usuarios.css';

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rol: 'usuario',
    activo: true
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const response = await usuarioService.getAll();
      setUsuarios(response.data.usuarios);
      setError('');
    } catch (err) {
      setError('Error al cargar usuarios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditar = (usuario) => {
    setEditando(usuario._id);
    setFormData({
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
      activo: usuario.activo
    });
  };

  const handleCancelar = () => {
    setEditando(null);
    setFormData({
      nombre: '',
      email: '',
      rol: 'usuario',
      activo: true
    });
  };

  const handleGuardar = async (id) => {
    try {
      await usuarioService.update(id, formData);
      await cargarUsuarios();
      setEditando(null);
      alert('Usuario actualizado correctamente');
    } catch (err) {
      alert('Error al actualizar usuario');
      console.error(err);
    }
  };

  const handleEliminar = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar a ${nombre}?`)) {
      try {
        await usuarioService.delete(id);
        await cargarUsuarios();
        alert('Usuario eliminado correctamente');
      } catch (err) {
        alert(err.response?.data?.mensaje || 'Error al eliminar usuario');
        console.error(err);
      }
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  if (loading) {
    return <div className="loading">Cargando usuarios...</div>;
  }

  return (
    <div className="usuarios-container">
      <div className="usuarios-header">
        <h1>Gestión de Usuarios</h1>
        <p>Total de usuarios: {usuarios.length}</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table className="usuarios-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Fecha Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario._id}>
                <td>
                  {editando === usuario._id ? (
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="input-edit"
                    />
                  ) : (
                    usuario.nombre
                  )}
                </td>
                <td>
                  {editando === usuario._id ? (
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-edit"
                    />
                  ) : (
                    usuario.email
                  )}
                </td>
                <td>
                  {editando === usuario._id ? (
                    <select
                      name="rol"
                      value={formData.rol}
                      onChange={handleChange}
                      className="input-edit"
                    >
                      <option value="usuario">Usuario</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    <span className={`badge ${usuario.rol === 'admin' ? 'admin' : 'user'}`}>
                      {usuario.rol}
                    </span>
                  )}
                </td>
                <td>
                  {editando === usuario._id ? (
                    <input
                      type="checkbox"
                      name="activo"
                      checked={formData.activo}
                      onChange={handleChange}
                    />
                  ) : (
                    <span className={`badge ${usuario.activo ? 'active' : 'inactive'}`}>
                      {usuario.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  )}
                </td>
                <td>{new Date(usuario.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    {editando === usuario._id ? (
                      <>
                        <button
                          onClick={() => handleGuardar(usuario._id)}
                          className="btn-save"
                        >
                          ✓
                        </button>
                        <button onClick={handleCancelar} className="btn-cancel">
                          ✕
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEditar(usuario)}
                          className="btn-edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleEliminar(usuario._id, usuario.nombre)}
                          className="btn-delete"
                        >
                          🗑️
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Usuarios;