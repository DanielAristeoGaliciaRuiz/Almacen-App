import React from 'react';
import '../styles/EditarProducto.css';

const EditarProducto = () => {
  return (
    <div className="editar-container">
      <aside className="editar-sidebar">
        <div className="icon">🏠</div>
        <nav className="editar-nav">
          <a href="#">Inicio</a>
          <a href="#">Inventario</a>
          <a href="#">Agregar producto</a>
          <a href="#">Cerrar sesión</a>
        </nav>
      </aside>

      <main className="editar-main">
        <div className="editar-card">
          <h2 className="editar-titulo">Editar Producto</h2>

          <label className="editar-label">Nombre del producto</label>
          <input type="text" className="editar-input" defaultValue="Baragón" />

          <label className="editar-label">Cantidad</label>
          <input type="number" className="editar-input" defaultValue="18" />

          <label className="editar-label">Fecha de caducidad</label>
          <input type="date" className="editar-input" defaultValue="2024-04-24" />

          <div className="editar-botones">
            <button className="boton-cancelar">Cancelar</button>
            <button className="boton-guardar">Guardar</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditarProducto;
