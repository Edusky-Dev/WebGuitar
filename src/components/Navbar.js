import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import RegisterForm from './RegisterForm';
import Login from './Login'; // Importa el componente Login
import logo from './img/logo.png'; // Importa el logo correctamente

const Navbar = () => {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [user, setUser] = useState(null); // Estado para el usuario logueado

  const handleLogout = () => {
    setUser(null); // Restablece el usuario a null
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">
            <img src={logo} alt="Logo" />
          </Link>
          <span>MyWebsite</span>
        </div>
        <ul className="navbar-links">
          <li><Link to="/tutoriales">Tutoriales</Link></li>
          <li><a href="#comunidad">Comunidad</a></li>
          <li><a href="#academias">Academias afiliadas</a></li>
          <li><a href="#canciones">Canciones</a></li>
        </ul>
        <div className="navbar-actions">
          {user ? (
            <>
              <span className="navbar-user">Hola, {user}</span>
              <button className="navbar-button" onClick={handleLogout}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <button className="navbar-button" onClick={() => setShowLoginForm(true)}>Login</button>
              <button
                className="navbar-button register-button"
                onClick={() => setShowRegisterForm(true)}
              >
                Register
              </button>
            </>
          )}
        </div>
      </nav>

      {showRegisterForm && <RegisterForm onClose={() => setShowRegisterForm(false)} />}
      {showLoginForm && <Login onLogin={(username) => {
        setUser(username);
        setShowLoginForm(false);
      }} />}
    </>
  );
};

export default Navbar;
