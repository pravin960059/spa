import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Heart, Leaf, Users } from 'lucide-react';
import './Team.css';

const team = [
  { name: 'Dr. Vaidya K. Kumar', role: 'Chief Ayurvedic Physician', bio: 'Fourth-generation healer from a traditional Kerala gurukulam lineage.', icon: '🕉️' },
  { name: 'Pratheesh Nair', role: 'Abhyanga Master', bio: '15+ years of synchronized warm-oil massage from Kerala\'s leading Ayurvedic center.', icon: '👐' },
  { name: 'Lakshmi Menon', role: 'Panchakarma Specialist', bio: 'Expert in classical detoxification therapies and Shirodhara technique.', icon: '☀️' },
  { name: 'Ravi Krishnan', role: 'Herbal Therapist', bio: 'Herbalist trained in the Kottakkal tradition of Ayurvedic pharmacology and oil preparation.', icon: '🌿' },
];

export default function Team() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section className="section team" id="team" ref={ref}>
      <div className="container">
        <div className="section__header">
          <span className="section__label">Our Acharyas</span>
          <h2 className="section__title">Meet the Healers</h2>
          <p className="section__subtitle">Traditional physicians from Kerala\'s most revered Ayurvedic families.</p>
        </div>
        <div className="team__grid">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              className="team-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="team-card__avatar">
                <span className="team-card__emoji">{member.icon}</span>
              </div>
              <h3 className="team-card__name">{member.name}</h3>
              <p className="team-card__role">{member.role}</p>
              <p className="team-card__bio">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
