import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote: 'The Panchakarma program transformed my health completely. I arrived exhausted and left reborn. This is not just a spa—it\'s a sanctuary of ancient wisdom.',
    name: 'Priya Sharma',
    location: 'Mumbai, India',
  },
  {
    id: 2,
    quote: 'Experiencing Shirodhara during monsoon season in Kerala was magical. The sound of rain, the warmth of the ghee—pure bliss. I found my center again.',
    name: 'Michael Chen',
    location: 'Singapore',
  },
  {
    id: 3,
    quote: 'As a doctor myself, I was skeptical. But the traditional Kerala Ayurvedic therapies here are the real thing. Exceptional knowledge, genuine care, profound results.',
    name: 'Dr. Anjali Krishnan',
    location: 'Chennai, India',
  },
  {
    id: 4,
    quote: 'The backwater location, the authentic treatments, the warm Kerala hospitality—every moment was healing. This is what wellness truly means.',
    name: 'Emma Laurent',
    location: 'Paris, France',
  },
];

export default function Testimonials() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section testimonials" id="testimonials" ref={ref}>
      <div className="container">
        <motion.div className="section__header" initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}>
          <span className="section__label">Guest Stories</span>
          <h2 className="section__title">Healing Journeys</h2>
          <p className="section__subtitle">Transformation through the ancient wisdom of Kerala Ayurveda.</p>
        </motion.div>

        <div className="testimonials__carousel">
          <div className="testimonials__viewport">
            <AnimatePresence mode="wait">
              <motion.div key={testimonials[current].id} className="testimonial" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}>
                <p className="testimonial__quote">{testimonials[current].quote}</p>
                <div className="testimonial__author">
                  <div className="testimonial__icon-wrap">
                    <Leaf size={24} />
                  </div>
                  <div className="testimonial__info">
                    <p className="testimonial__name">{testimonials[current].name}</p>
                    <p className="testimonial__location">{testimonials[current].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="testimonials__controls">
            <button className="testimonials__btn" onClick={prev} aria-label="Previous testimonial">
              <ChevronLeft size={18} />
            </button>
            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button key={i} className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`} onClick={() => setCurrent(i)} aria-label={`Testimonial ${i + 1}`} />
              ))}
            </div>
            <button className="testimonials__btn" onClick={next} aria-label="Next testimonial">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
