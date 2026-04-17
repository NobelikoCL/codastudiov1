import React from 'react';
import { Rocket, Clock, Paintbrush2 } from 'lucide-react';
import { motion } from 'motion/react';
import './WhyUs.css';

const features = [
  {
    icon: <Paintbrush2 size={32} className="feature-icon" />,
    title: 'Diseño No-Plantillero',
    description: 'Olvídate de WordPress genéricos. Diseñamos a la medida con UI/UX avanzado para que tu marca grite autoridad y convierta visitas en clientes.'
  },
  {
    icon: <Clock size={32} className="feature-icon orange-icon" />,
    title: 'Automatización con n8n',
    description: '¿Tareas repetitivas? Las conectamos en piloto automático. Formularios, e-mails, CRM e IA trabajando solos 24/7 para ahorrarte hasta 20 horas semanales.'
  },
  {
    icon: <Rocket size={32} className="feature-icon purple-icon" />,
    title: 'Desempeño Extremo',
    description: 'Construidas en React bajo infraestructura top-tier. Tu competencia cargará en 4 segundos, nosotros en milisegundos. Retén a toda tu audiencia.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const WhyUs = () => {
  return (
    <section id="why-us" className="why-us">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Emprender ya es <span className="text-gradient">difícil</span></h2>
          <p className="section-subtitle">No permitas que tu web o las operaciones manuales sean un freno más. Así te ayudamos:</p>
        </motion.div>

        <motion.div 
          className="bento-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={cardVariants} className="bento-card glass-panel" whileHover={{ y: -5 }}>
              <div className={`icon-wrapper wrap-${index}`}>
                {feature.icon}
              </div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-text">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;
