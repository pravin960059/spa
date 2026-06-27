import { motion } from 'framer-motion';
import { useSmoothScroll } from '../hooks/useParallax';

export default function Footer() {
  useSmoothScroll();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h3 className="footer__brand">Serenity Spa</h3>
            <p className="footer__desc">
              A luxury wellness retreat dedicated to nurturing your mind, body, and soul through holistic practices.
            </p>
          </div>
          <div className="footer__col">
            <h4>Services</h4>
            <a href="#services">Massage Therapy</a>
            <a href="#services">Facials & Skincare</a>
            <a href="#services">Hydrotherapy</a>
            <a href="#services">Meditation & Yoga</a>
          </div>
          <div className="footer__col">
            <h4>Quick Links</h4>
            <a href="#treatments">Featured Treatments</a>
            <a href="#team">Our Team</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Book Now</a>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <a href="tel:+13105550199">(310) 555-0199</a>
            <a href="mailto:serenity@wellness.com">serenity@wellness.com</a>
            <a href="#">88 Tranquility Lane</a>
            <a href="#">Beverly Hills, CA</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© 2025 Serenity Spa. All rights reserved.</p>
          <p>Crafted with care for your wellness journey.</p>
        </div>
      </div>
    </footer>
  );
}
