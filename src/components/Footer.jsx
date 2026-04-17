import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Twitter, Box } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import LogoMark from './LogoMark';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="logo-container">
              <LogoMark size={28} />
              <span className="logo-text" style={{marginLeft: '0.4rem'}}>
                CODA<span className="logo-accent">STUDIO</span>
              </span>
            </div>
            <p className="footer-desc">
              {COMPANY_INFO.tagline}. Arquitectura de software y automatización para negocios que no se detienen.
            </p>
          </motion.div>
          
          <motion.div 
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="footer-title">Plataforma</h4>
            <a href="/">Inicio</a>
            <a href="/servicios">Precio & Servicios</a>
            <a href="/nosotros">Quienes Somos</a>
          </motion.div>

          <motion.div 
            className="footer-contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="footer-title">Conecta con Coda</h4>
            <div className="social-links-footer">
              <a href={COMPANY_INFO.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>
              <a href={COMPANY_INFO.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
              <a href={COMPANY_INFO.social.twitter} target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>
              <a href={COMPANY_INFO.social.behance} target="_blank" rel="noopener noreferrer"><Box size={20} /></a>
            </div>
            <a href={`mailto:${COMPANY_INFO.email}`} className="footer-email">{COMPANY_INFO.email}</a>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name.toUpperCase()}. All rights reserved.</p>
          <motion.div 
            className="badge-tech"
            whileHover={{ scale: 1.05, borderColor: '#FF664A', color: '#FF664A' }}
          >
             Infraestructura Digital Premium
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
