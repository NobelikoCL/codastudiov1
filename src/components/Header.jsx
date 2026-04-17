import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { LogIn, LogOut, User } from 'lucide-react';
import LogoMark from './LogoMark';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, login, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`header ${scrolled ? 'glass-panel scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container header-content">
        <Link to="/" className="logo-container" style={{ textDecoration: 'none', color: 'inherit' }}>
          <LogoMark size={32} />
          <span className="logo-text" style={{marginLeft: '0.4rem'}}>
            CODA<span className="logo-accent">STUDIO</span>
          </span>
        </Link>
        
        <nav className="desktop-nav">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/servicios" className="nav-link">Servicios & Precios</Link>
          <Link to="/nosotros" className="nav-link">Quienes Somos</Link>
          {user && <Link to="/admin" className="nav-link">Gestión</Link>}
        </nav>

        <div className="cta-container">
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="user-indicator">
                <User size={16} color="var(--electric-cyan)" />
                <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>ADMIN</span>
              </div>
              <motion.button 
                onClick={logout}
                className="btn-secondary btn-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <LogOut size={16} /> Salir
              </motion.button>
            </div>
          ) : (
            <motion.button 
              onClick={login}
              className="btn-secondary btn-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <LogIn size={16} /> Acceso Admin
            </motion.button>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
