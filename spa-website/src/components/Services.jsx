import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Activity, Droplets, Wind, Flame, Leaf, Sun } from 'lucide-react';
import './Services.css';

const services = [
  { Icon: Activity, title: 'Abhyanga Massage', desc: 'Full-body warm oil massage using traditional Ayurvedic herbal oils to balance doshas and nourish tissues.', duration: '90 min' },
  { Icon: Droplets, title: 'Shirodhara', desc: 'Continuous pouring of warm medicated oil on the forehead third-eye point to induce deep relaxation.', duration: '60 min' },
  { Icon: Wind, title: 'Nasya Therapy', desc: 'Nasal administration of herbal preparations to cleanse and rejuvenate the head and neck region.', duration: '45 min' },
  { Icon: Flame, title: 'Swedana', desc: 'Herbal steam therapy that opens pores, eliminates toxins, and prepares the body for detoxification.', duration: '30 min' },
  { Icon: Leaf, title: 'Panchakarma', desc: 'The ultimate five-fold detoxification therapy restoring balance to body, mind, and spirit.', duration: '7-14 days' },
  { Icon: Sun, title: 'Udvartana', desc: 'Dry herbal powder massage for exfoliation, lymphatic drainage, and overall rejuvenation.', duration: '60 min' },
];

export default function Services() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section className="section services" id="services" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="section__label">Ayurvedic Services</span>
          <h2 className="section__title">Ancient Healing Rituals</h2>
          <p className="section__subtitle">Authentic Kerala Ayurvedic therapies rooted in 5,000 years of wisdom.</p>
        </motion.div>
        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ Icon, title, desc, duration, index, isVisible }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlarePos({ x, y });
    setTilt({ x: tiltX, y: tiltY });
  };
  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlarePos({ x: 50, y: 50 });
  };
  const isHovered = tilt.x !== 0 || tilt.y !== 0;

  return (
    <motion.div
      ref={cardRef}
      className="service-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
      }}
    >
      <div
        className="service-card__glare"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.5) 0%, transparent 50%)`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />
      <div className="service-card__content">
        <div className="service-card__icon-wrap"><Icon size={28} strokeWidth={1.8} /></div>
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__desc">{desc}</p>
        <div className="service-card__footer">
          <span className="service-card__duration">{duration}</span>
          <span className="service-card__arrow">Learn More →</span>
        </div>
      </div>
    </motion.div>
  );
}