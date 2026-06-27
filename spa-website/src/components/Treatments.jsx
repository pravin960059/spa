import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Treatments.css';

const treatments = [
  {
    tag: 'Signature',
    title: 'Abhyanga with Kottakkal Oils',
    desc: 'Four-handed synchronized warm oil massage using classical Ayurvedic formulations from Kerala\'s renowned Arya Vaidya Sala.',
    price: '$220',
    duration: '90 min',
    gradient: 'linear-gradient(135deg, #D4A574 0%, #8B6F5C 100%)',
  },
  {
    tag: 'Premium',
    title: 'Shirodhara with Medicated Ghee',
    desc: 'Therapeutic continuous pouring of warm herbal ghee on the ajna chakra for profound meditation and anxiety relief.',
    price: '$280',
    duration: '75 min',
    gradient: 'linear-gradient(135deg, #2D5A4A 0%, #4A7C6F 100%)',
  },
  {
    tag: 'Exclusive',
    title: 'Navarakizhi (Rice Bolus)',
    desc: 'Medicated rice boluses soaked in herbal decoction and milk, pounded and applied to the body. A rejuvenating masterpiece from Kerala.',
    price: '$260',
    duration: '90 min',
    gradient: 'linear-gradient(135deg, #C9A227 0%, #8B7355 100%)',
  },
];

export default function Treatments() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section className="section treatments" id="treatments" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="section__label">Signature Rituals</span>
          <h2 className="section__title">Kerala's Finest Ayurvedic Experiences</h2>
          <p className="section__subtitle">Curated treatments blending ancient wisdom with luxurious care.</p>
        </motion.div>

        <div className="treatments__grid">
          {treatments.map((t, i) => (
            <TreatmentCard key={t.title} {...t} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TreatmentCard({ tag, title, desc, price, duration, gradient, index, isVisible }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    setGlarePos({ x, y });
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlarePos({ x: 50, y: 50 });
  };

  const isHovered = rotate.x !== 0 || rotate.y !== 0;

  return (
    <motion.div
      ref={cardRef}
      className="treatment-card"
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.19, 1, 0.22, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="treatment-card__body"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className="treatment-card__shine"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 25%, transparent 55%)`,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        />
        <div className="treatment-card__reflection" />
        <div className="treatment-card__content">
          <div className="treatment-card__image" style={{ background: gradient }} />
          <span className="treatment-card__tag">{tag}</span>
          <h3 className="treatment-card__title">{title}</h3>
          <p className="treatment-card__desc">{desc}</p>
          <div className="treatment-card__footer">
            <span className="treatment-card__price">{price}</span>
            <span className="treatment-card__duration">{duration}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
