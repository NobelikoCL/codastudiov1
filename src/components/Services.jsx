import React from 'react';
import { MousePointerClick, TrendingUp, Sparkles, Code2, Database, ShieldCheck, BarChart3, Search, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES_PRICING } from '../constants';
import './Services.css';

const iconMap = {
  'landing-page': <MousePointerClick className="service-icon" />,
  'orm': <ShieldCheck className="service-icon" />,
  'crm': <Database className="service-icon" />,
  'automation': <TrendingUp className="service-icon orange-gradient" />,
  'digital-systems': <Code2 className="service-icon" />,
  'dashboards': <BarChart3 className="service-icon" />,
  'seo': <Search className="service-icon" />,
  'sem': <Sparkles className="service-icon purple-gradient" />,
  'rrss': <Share2 className="service-icon" />
};

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Infraestructura Digital de <span className="text-gradient">Alto Valor</span></h2>
          <p className="section-subtitle">Soluciones diseñadas estratégicamente para resolver cuellos de botella y maximizar tu rentabilidad.</p>
        </motion.div>

        <div className="services-grid">
          {SERVICES_PRICING.slice(0, 6).map((service, index) => (
            <motion.div 
              key={service.id} 
              className="service-card glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5, background: 'var(--bg-editor)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`service-icon-wrapper w-${index % 4}`}>
                {iconMap[service.id]}
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-text">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
