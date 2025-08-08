import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import '../styles/AgregarProducto.css';

const AgregarProducto = () => {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [fechaCaducidad, setFechaCaducidad] = useState('');
  const [sugerencias, setSugerencias] = useState([]);
  const [mostrarSugerencias, setMostrarSugerencias] = useState(false);
  const navigate = useNavigate();

  const handleNombreChange = async (e) => {
    const valor = e.target.value;
    setNombre(valor);

    if (valor.length < 2) {
      setSugerencias([]);
      setMostrarSugerencias(false);
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:3000/api/productos?nombre=${valor}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      });

      const data = await response.json();
      setSugerencias(data);
      setMostrarSugerencias(true);
    } catch (error) {
      console.error('Error al obtener sugerencias:', error);
      setSugerencias([]);
      setMostrarSugerencias(false);
    }
  };

  const seleccionarSugerencia = (nombreSeleccionado) => {
    setNombre(nombreSeleccionado);
    setMostrarSugerencias(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !cantidad || !fechaCaducidad) {
      return alert('Por favor llena todos los campos');
    }

    if (parseInt(cantidad) < 0) {
      return alert('La cantidad no puede ser negativa');
    }

    const token = localStorage.getItem('token');
    if (!token) return navigate('/');

    try {
      const response = await fetch('http://localhost:3000/api/productos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          nombre,
          cantidad: parseInt(cantidad),
          fecha_caducidad: fechaCaducidad,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const mensaje = data?.error || 'No se pudo registrar el producto';
        throw new Error(mensaje);
      }

      alert('Producto registrado correctamente');
      navigate('/dashboard');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="dashboard-container">
              <h1 className="dashboard-title">Agregar Producto</h1>
      <div className="dashboard-card">
        <Sidebar />

        <main className="producto-main">
          <form onSubmit={handleSubmit} className="producto-card">
            <h2 className="producto-titulo">Productos</h2>

            <label className="producto-label">Nombre del producto</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="producto-input"
                value={nombre}
                onChange={handleNombreChange}
                onBlur={(e) => {
                  setTimeout(() => {
                    if (!document.activeElement.closest('.sugerencias-lista')) {
                      setMostrarSugerencias(false);
                    }
                  }, 150);
                }}
                onFocus={() => nombre.length >= 2 && setMostrarSugerencias(true)}
                required
              />

              {mostrarSugerencias && sugerencias.length > 0 && (
                <ul className="sugerencias-lista">
                  {sugerencias.map((prod, idx) => (
                    <li
                      key={idx}
                      onClick={() => seleccionarSugerencia(prod.nombre)}
                      className="sugerencia-item"
                    >
                      {prod.nombre}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <label className="producto-label">Cantidad</label>
            <input
              type="number"
              className="producto-input"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              required
            />

            <label className="producto-label">Fecha de caducidad</label>
            <input
              type="date"
              className="producto-input"
              value={fechaCaducidad}
              onChange={(e) => setFechaCaducidad(e.target.value)}
              required
            />

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                type="button"
                className="producto-boton-cancelar"
                onClick={() => navigate('/dashboard')}
              >
                Cancelar
              </button>
              <button type="submit" className="producto-boton">Guardar</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AgregarProducto;
