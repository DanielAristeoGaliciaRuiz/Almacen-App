import React, { useEffect, useState } from 'react';
import '../styles/Requisiciones.css';
import Sidebar from '../components/Sidebar';

const Requisiciones = () => {
  const [requisiciones, setRequisiciones] = useState([]);

 useEffect(() => {
  const fetchRequisiciones = async () => {
    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:3000/api/requisiciones', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error('No autorizado');
      }

      const data = await res.json();
      setRequisiciones(data);
    } catch (error) {
      console.error('Error al cargar requisiciones:', error);
      setRequisiciones([]); 
    }
  };

  fetchRequisiciones();
}, []);


  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Requisiciones</h1>
      <div className="dashboard-card">
        <Sidebar />
        <main className="requisiciones-main">
          <div className="requisiciones-grid">
            {requisiciones.map((r) => (
              <div key={r.id_requisicion} className="requisicion-card">
                <h3>{r.folio}</h3>
                <p><strong>Solicitado por:</strong> {r.solicitado_por}</p>
                <p><strong>Fecha:</strong> {r.fecha}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Requisiciones;
