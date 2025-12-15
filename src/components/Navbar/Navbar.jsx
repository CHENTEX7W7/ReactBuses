import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
    
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <img 
            src="../img/quijarro.png" 
            alt="Quijarro Transportes" 
            className="logo-img"
          />
          <span className="logo-text">Quijarro Transportes</span>
        </div>

        {/* Menú para desktop */}
        <ul className="navbar-menu desktop">
          <li 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            <a href="#home">Inicio</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => handleNavClick('services')}
          >
            <a href="#services">Servicios</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <a href="#about">Nosotros</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => handleNavClick('contact')}
          >
            <a href="#contact">Contacto</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => handleNavClick('login')}
          >
            <a href="../pages/formulario.html" className="btn-login">
              Iniciar Sesión
            </a>
          </li>
        </ul>

        {/* Botón hamburguesa para móvil */}
        <button 
          className="menu-toggle" 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Menú para móvil */}
        <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}></div>
        <ul className={`navbar-menu mobile ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-header">
            <div className="navbar-logo">
              <img 
                src="../img/quijarro.png" 
                alt="Quijarro Transportes" 
                className="logo-img"
              />
              <span className="logo-text">Quijarro Transportes</span>
            </div>
            <button className="close-menu" onClick={toggleMenu}>×</button>
          </div>
          
          <li 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            <a href="#home">Inicio</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => handleNavClick('services')}
          >
            <a href="#services">Servicios</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <a href="#about">Nosotros</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => handleNavClick('contact')}
          >
            <a href="#contact">Contacto</a>
          </li>
          <li 
            className={`nav-item ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => handleNavClick('login')}
          >
            <a href="../pages/formulario.html" className="btn-login">
              Iniciar Sesión
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;