import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSmoothScroll } from '../hooks/useParallax';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#services', label: 'Ayurvedic Services' },
    { href: '#treatments', label: 'Signature Rituals' },
    { href: '#team', label: 'Our Acharyas' },
    { href: '#testimonials', label: 'Stories' },
    { href: '#contact', label: 'Book Visit' },
  ];

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className=\"nav__inner\">
        <a href=\"#\" className=\"nav__logo\">Kerala<span className=\"nav__logo-accent\">Ayur</span></a>
        <ul className=\"nav__links\">
          {links.map((link, i) => (
            <li key={link.href}>
              <motion.a href={link.href} className=\"nav__link\" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.4 }}>
                {link.label}
              </motion.a>
            </li>
          ))}
          <li><a href=\"#contact\" className=\"nav__cta\">Book Now</a></li>
        </ul>
        <button className=\"nav__hamburger\" onClick={() => setMobileOpen(!mobileOpen)} aria-label=\"Toggle menu\">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className=\"nav__mobile\" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className=\"nav__mobile-link\" onClick={() => setMobileOpen(false)}>{link.label}</a>
            ))}
            <a href=\"#contact\" className=\"btn btn--primary nav__mobile-cta\" onClick={() => setMobileOpen(false)}>Book Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}