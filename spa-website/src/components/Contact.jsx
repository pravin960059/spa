import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section className="section contact" id="contact" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="section__label">Book Now</span>
          <h2 className="section__title">Begin Your Journey</h2>
          <p className="section__subtitle">Reserve your session and take the first step towards lasting wellness.</p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" placeholder="Your first name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" placeholder="Your last name" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Interest</label>
                <select id="service">
                  <option value="">Select a treatment</option>
                  <option value="massage">Massage Therapy</option>
                  <option value="facial">Facials & Skincare</option>
                  <option value="hydrotherapy">Hydrotherapy</option>
                  <option value="meditation">Meditation & Yoga</option>
                  <option value="royal">Royal Himalayan Stone</option>
                  <option value="diamond">Diamond Radiance Facial</option>
                  <option value="sound">Tibetan Sound Bath</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input type="date" id="date" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Special Requests</label>
                <textarea id="message" placeholder="Any allergies, preferences, or special requests..." />
              </div>
              <button type="submit" className="btn btn--primary btn--lg contact-submit">Request Appointment</button>
            </form>
          </motion.div>

          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <h3 className="contact__info-title">Visit Our Sanctuary</h3>
            <div className="contact__info-item">
              <div className="contact__info-icon"><MapPin size={20} /></div>
              <div className="contact__info-text">
                <h4>Location</h4>
                <p>88 Tranquility Lane<br />Beverly Hills, CA 90210</p>
              </div>
            </div>
            <div className="contact__info-item">
              <div className="contact__info-icon"><Phone size={20} /></div>
              <div className="contact__info-text">
                <h4>Phone</h4>
                <p>+1 (310) 555-0199</p>
              </div>
            </div>
            <div className="contact__info-item">
              <div className="contact__info-icon"><Mail size={20} /></div>
              <div className="contact__info-text">
                <h4>Email</h4>
                <p>serenity@wellness.com</p>
              </div>
            </div>
            <div className="contact__info-item">
              <div className="contact__info-icon"><Clock size={20} /></div>
              <div className="contact__info-text">
                <h4>Hours</h4>
                <p>Mon-Sat: 7am - 9pm<br />Sun: 9am - 6pm</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
