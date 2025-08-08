import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <aside className="dashboard-sidebar">
      <div className="icon">🏠</div>
      <nav className="dashboard-nav">
        <a href="#" onClick={() => navigate('/dashboard')}>Inicio</a>
        <a href="#" onClick={() => navigate('/agregar-producto')}>Agregar producto</a>
        <a href="#" onClick={() => navigate('/agregar-requisicion')}>Agregar requisición</a>
        <a href="#" onClick={() => navigate('/requisiciones')}>Requisiciones</a>
        <a href="#" onClick={handleLogout}>Cerrar sesión</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
