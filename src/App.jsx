import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AgregarProducto from './components/AgregarProducto';
import Requisiciones from './components/Requisiciones';
import AgregarRequisicion from './components/AgregarRequisicion';

import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
        <Route path="/requisiciones" element={<Requisiciones />} />
        <Route path="/agregar-requisicion" element={<AgregarRequisicion />} />
      </Routes>
    </Router>
  );
}

export default App;
