import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="dev-animated-bg"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            className="badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge-dot"></span> Potencia tu Marca hoy
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            Escalamos tu Facturación con <br />
            <span className="text-gradient">Infraestructura Digital</span> Premium
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            No vendemos simples webs. Construimos sistemas de conversión total 
            y automatizamos tu operación con n8n para que tu negocio crezca 
            mientras tú te enfocas en la estrategia.
          </motion.p>
          
          <motion.div 
            className="hero-cta-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button 
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,255,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              Agenda una llamada <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </motion.button>
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles size={18} style={{ marginRight: '8px' }} /> Ver Portafolio
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
