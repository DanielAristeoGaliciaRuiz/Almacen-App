import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ correo: email, contraseña: password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
      }

      localStorage.setItem('token', data.token);
localStorage.setItem('usuario', JSON.stringify(data.usuario));
localStorage.setItem('id_usuario', data.usuario.id_usuario);

      navigate('/dashboard'); 
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-card">
        <div className="login-header">
          <div style={{ fontSize: '2rem' }}>🏠</div>
          <h1>ALMACÉN</h1>
        </div>

        {error && <div className="login-error">{error}</div>}

        <label className="login-label">Email</label>
        <input
          type="email"
          className="login-input"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="login-label">Contraseña</label>
        <input
          type="password"
          className="login-input"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div style={{ marginBottom: '1rem' }}>
          <input
            type="checkbox"
            className="login-checkbox"
            checked={remember}
            onChange={() => setRemember(!remember)}
          />
          Recordarme
        </div>

        <button type="submit" className="login-button">
          Iniciar Sesión
        </button>

        <div className="login-footer">¿Olvidaste tu contraseña?</div>
      </form>
    </div>
  );
};

export default Login;


