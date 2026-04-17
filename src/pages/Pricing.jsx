import React from 'react';
import { motion } from 'motion/react';
import { SERVICES_PRICING } from '../constants';
import { Check } from 'lucide-react';
import './Pricing.css';

function Pricing() {
  return (
    <div className="pricing-page">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-header"
          style={{ paddingTop: '120px' }}
        >
          <h1 className="section-title">Inversión en Infraestructura Digital</h1>
          <p className="section-subtitle">Servicios premium diseñados para empresas que buscan el próximo nivel de eficiencia y escala.</p>
        </motion.div>

        <div className="pricing-grid">
          {SERVICES_PRICING.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="pricing-card"
            >
              <div className="pricing-header">
                <span className="service-badge">Service Pack</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
              
              <div className="price-tag">{service.price}</div>
              
              <ul className="features-list">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <Check size={16} className="check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                Agendar Consultoría
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pricing;
