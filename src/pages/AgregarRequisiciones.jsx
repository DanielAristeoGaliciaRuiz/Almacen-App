import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/AgregarRequisicion.css';

const AgregarRequisicion = () => {
  const [folio, setFolio] = useState('');
  const [productos, setProductos] = useState([
    { nombre: '', cantidadSolicitada: '' }
  ]);
  const [solicitadoPor, setSolicitadoPor] = useState('');

  const handleChangeProducto = (index, field, value) => {
    const nuevos = [...productos];
    nuevos[index][field] = value;
    setProductos(nuevos);
  };

  const agregarProducto = () => {
    setProductos([...productos, { nombre: '', cantidadSolicitada: '' }]);
  };

  const eliminarProducto = (index) => {
    const nuevos = productos.filter((_, i) => i !== index);
    setProductos(nuevos);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    const id_usuario_solicita = localStorage.getItem('id_usuario');

    if (!token || !id_usuario_solicita) {
      alert('No autenticado');
      return;
    }

    
    if (!folio || productos.some(p => !p.nombre || isNaN(parseInt(p.cantidadSolicitada)))) {
      alert('Completa todos los campos correctamente.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/requisiciones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      body: JSON.stringify({
  folio,
  fecha: new Date().toISOString().split('T')[0],
  solicitado_por: solicitadoPor,
  productos: productos.map(p => ({
    nombre_producto: p.nombre,
    cantidad_solicitada: parseInt(p.cantidadSolicitada)
  }))
})
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error?.message || 'Error al guardar requisición');
      }

      const data = await response.json();
      alert(`Requisición guardada correctamente (ID: ${data.id_requisicion})`);
      setFolio('');
      setProductos([{ nombre: '', cantidadSolicitada: '' }]);
    } catch (error) {
      console.error('Error al guardar requisición:', error);
      alert(error.message);
    }
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Crear Requisición</h1>
      <div className="dashboard-card">
        <Sidebar />
        <main className="producto-main">
          <form onSubmit={handleSubmit} className="producto-card">
            <div className="producto-row">
              <div className="producto-column">
                <label className="producto-label">Folio</label>
                <input
                  type="text"
                  name="folio"
                  value={folio}
                  onChange={(e) => setFolio(e.target.value)}
                  className="producto-input"
                  required
                />
              </div>
              <div className='producto-column'>
                <label className="producto-label">Solicitado por</label>
<input
  type="text"
  name="solicitado_por"
  value={solicitadoPor}
  onChange={(e) => setSolicitadoPor(e.target.value)}
  className="producto-input"
  required
/>
</div>
              <div className="producto-column">
                <label className="producto-label">Fecha</label>
                <input
                  type="text"
                  value={new Date().toISOString().split('T')[0]}
                  className="producto-input"
                  readOnly
                />
              </div>
            </div>

            <div className="productos-scroll">
            {productos.map((p, index) => (
              <div key={index} className="producto-row">
                <div className="producto-column-captura">
                  <label className="producto-label">Producto</label>
                  <input
                    type="text"
                    value={p.nombre}
                    onChange={(e) => handleChangeProducto(index, 'nombre', e.target.value)}
                    className="producto-input"
                    required
                  />
                </div>

                <div className="producto-column-captura">
                  <label className="producto-label">Cantidad</label>
                  <input
                    type="number"
                    value={p.cantidadSolicitada}
                    onChange={(e) => handleChangeProducto(index, 'cantidadSolicitada', e.target.value)}
                    className="producto-input"
                    required
                  />
                </div>

                {productos.length > 1 && (
                  <div className='eliminar-container-button'>
                  <button
                    type="button"
                    className="producto-boton-eliminar"
                    onClick={() => eliminarProducto(index)}
                  >
                    Eliminar
                  </button>              
                  </div>
                )}
              </div>
            ))}
            </div>

            <button
              type="button"
              className="producto-boton-agregar"
              onClick={agregarProducto}
            >
              + Agregar otro producto
            </button>

            <button type="submit" className="producto-boton">Guardar Requisición</button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AgregarRequisicion;
