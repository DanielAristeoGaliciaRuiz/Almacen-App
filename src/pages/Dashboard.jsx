import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [productos, setProductos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductos = async () => {
      const token = localStorage.getItem('token');
      if (!token) return navigate('/');

      try {
        const response = await fetch('http://localhost:3000/api/productos', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Error al obtener productos');
        }

        const data = await response.json();
        setProductos(data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchProductos();
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Inventario Dashboard</h1>

      <div className="dashboard-card">
        <Sidebar />

        <main className="dashboard-main">
          <h2 className="dashboard-subtitle">Inventario</h2>
          <div className="dashboard-table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Folio</th>
                  <th>Nombre</th>
                  <th>Cantidad</th>
                  <th>Fecha de caducidad</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p, idx) => (
                  <tr key={idx}>
                    <td>{p.id_producto}</td>
                    <td>{p.nombre}</td>
                    <td>{p.cantidad}</td>
                    <td>{new Date(p.fecha_caducidad).toLocaleDateString()}</td>
                    <td>{p.cantidad < 20 ? 'Bajo' : 'En stock'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            className="dashboard-add"
            onClick={() => navigate('/agregar-producto')}
          >
            +
          </button>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
