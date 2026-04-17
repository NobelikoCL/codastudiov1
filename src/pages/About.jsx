import React from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../constants';
import { History, Award, Code2, Rocket } from 'lucide-react';
import './About.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

function About() {
  return (
    <div className="about-page">
      <div className="about-bg-decoration"></div>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-header about-header"
        >
          <span className="about-pretitle">Trayectoria & Visión</span>
          <h1 className="section-title">Arquitectura Web para el Crecimiento</h1>
          <p className="section-subtitle">{COMPANY_INFO.tagline}</p>
        </motion.div>

        <motion.div 
          className="about-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="about-content">
            <h2 className="about-h2">Nuestra Historia</h2>
            <div className="about-divider"></div>
            <p className="about-text">{COMPANY_INFO.about}</p>
            
            <motion.div 
              className="stats-row"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="stat-item">
                <span className="stat-val">{COMPANY_INFO.yearsExperience}+</span>
                <span className="stat-label">Años de experiencia</span>
              </motion.div>
              <motion.div variants={itemVariants} className="stat-item">
                <span className="stat-val">150+</span>
                <span className="stat-label">Proyectos exitosos</span>
              </motion.div>
              <motion.div variants={itemVariants} className="stat-item">
                <span className="stat-val">24/7</span>
                <span className="stat-label">Soporte Técnico</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="values-grid"
            variants={containerVariants}
          >
            {[
              { icon: <History className="value-icon" />, title: 'Legado Digital', text: 'Construimos sistemas que perduran y escalan con tu negocio.' },
              { icon: <Award className="value-icon" />, title: 'Calidad Premium', text: 'No hacemos sitios baratos, hacemos infraestructuras de alto retorno.' },
              { icon: <Code2 className="value-icon" />, title: 'Código de Precisión', text: 'Cada línea de código está optimizada para rendimiento y seguridad.' },
              { icon: <Rocket className="value-icon" />, title: 'Mentalidad de Crecimiento', text: 'Tu éxito técnico es el motor de tu facturación.' }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, borderColor: 'var(--electric-cyan)' }}
                className="value-card glass-panel"
              >
                <div className="value-icon-box">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
