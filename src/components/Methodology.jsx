import React from 'react';
import { Target, Frame, Settings, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import './Methodology.css';

const steps = [
  {
    icon: <Target className="step-icon" />,
    title: 'Consultoría y Diagnóstico',
    description: 'Realizamos una auditoría profunda de tu operación actual. Identificamos fugas de leads, ineficiencias en procesos y oportunidades de automatización de alto impacto.'
  },
  {
    icon: <Frame className="step-icon" />,
    title: 'Arquitectura y Prototipado',
    description: 'Diseñamos no solo la interfaz visual, sino la arquitectura lógica de conversión. Cada elemento está pensado para guiar al usuario hacia la decisión de compra.'
  },
  {
    icon: <Settings className="step-icon" />,
    title: 'Ingeniería y Automatización',
    description: 'Desarrollamos tu infraestructura utilizando stacks modernos y conectamos tus sistemas via n8n para crear un ecosistema autónomo que trabaje por ti 24/7.'
  },
  {
    icon: <HeartHandshake className="step-icon" />,
    title: 'Optimización y Escala',
    description: 'Lanzamiento controlado y análisis de datos. Realizamos ajustes de precisión basados en el comportamiento real del usuario para asegurar el máximo ROI.'
  }
];

const Methodology = () => {
  return (
    <section id="methodology" className="methodology">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Tu Proyecto en <span className="text-gradient">4 Pasos</span></h2>
          <p className="section-subtitle">Sin tecnicismos aburridos. Un proceso transparente y de puro impacto.</p>
        </motion.div>

        <div className="timeline">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
            >
              <motion.div 
                className="timeline-marker glass-panel"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {step.icon}
              </motion.div>
              <div className="timeline-content glass-panel">
                <h3 className="timeline-title">
                  <span className="step-number">0{index + 1}.</span> {step.title}
                </h3>
                <p className="timeline-text">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
