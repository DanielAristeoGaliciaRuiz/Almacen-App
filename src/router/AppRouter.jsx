import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../features/auth/Login'; 
import Dashboard from '../pages/Dashboard';
import AgregarProducto from '../pages/AgregarProducto';
import EditarProducto from '../pages/EditarProducto';
import Requisiciones from '../pages/Requisiciones';
import AgregarRequisicion from '../pages/AgregarRequisiciones';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
          <Route path="/editar-producto" element={<EditarProducto />} />
          <Route path="/requisiciones" element={<Requisiciones />} />
          <Route path="/agregar-requisicion" element={<AgregarRequisicion />} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;