import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMousePosition } from '../hooks/useParallax';
import './Hero.css';

const floatElements = [
  { id: 1, size: 350, x: '8%', y: '12%', delay: 0, type: 'sphere', color: 'rgba(212,165,116,0.18)' },
  { id: 2, size: 220, x: '78%', y: '22%', delay: 1.5, type: 'botanical', color: 'rgba(107,142,107,0.22)' },
  { id: 3, size: 280, x: '65%', y: '68%', delay: 2.8, type: 'cinnamon', color: 'rgba(160,82,45,0.2)' },
  { id: 4, size: 200, x: '18%', y: '62%', delay: 1, type: 'sphere', color: 'rgba(229,182,88,0.2)' },
  { id: 5, size: 160, x: '88%', y: '55%', delay: 2, type: 'botanical', color: 'rgba(45,90,74,0.25)' },
  { id: 6, size: 300, x: '42%', y: '18%', delay: 0.5, type: 'sphere', color: 'rgba(201,162,39,0.15)' },
];

const crystals = [
  { id: 1, x: '12%', y: '28%', size: 90, rotate: 12 },
  { id: 2, x: '82%', y: '38%', size: 70, rotate: -18 },
  { id: 3, x: '48%', y: '72%', size: 110, rotate: 25 },
  { id: 4, x: '22%', y: '78%', size: 55, rotate: -8 },
];

export default function Hero() {
  const containerRef = useRef(null);
  const mouse = useMousePosition();
  const { scrollY } = useScroll();
  const [mouseOnHero, setMouseOnHero] = useState(false);

  const bgY = useTransform(scrollY, [0, 900], [0, 220]);
  const contentY = useTransform(scrollY, [0, 700], [0, 140]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.25]);
  const scale = useTransform(scrollY, [0, 700], [1, 1.12]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onEnter = () => setMouseOnHero(true);
    const onLeave = () => setMouseOnHero(false);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className=\"hero\" ref={containerRef}>
      <div className=\"hero__scene\">
        <motion.div className=\"hero__bg-gradient\" style={{ y: bgY, scale }} />

        <div className=\"hero__grid-overlay\" />

        <div className=\"hero__backwater-reflection\" />

        <div className=\"hero__depth-layer hero__depth--far\" style={{ y: useTransform(scrollY, [0, 1200], [0, 180]) }}>
          {floatElements.map((el) => (
            <motion.div
              key={el.id}
              className={`hero__float hero__float--${el.type}`}
              style={{
                width: el.size,
                height: el.size,
                left: el.x,
                top: el.y,
                background: el.color,
                animationDelay: `${el.delay}s`,
              }}
              animate={{
                y: [0, -35, 0],
                x: mouseOnHero ? [0, (mouse.x / window.innerWidth - 0.5) * 50] : [0, 0],
                rotate: [0, 6, -6, 0],
              }}
              transition={{
                duration: 9 + el.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
          <div className=\"hero__palm-leaf\" style={{ left: '5%', top: '20%', transform: 'rotate(-25deg)' }} />
          <div className=\"hero__palm-leaf\" style={{ right: '8%', top: '40%', transform: 'rotate(15deg) scaleX(-1)' }} />
        </div>

        <div className=\"hero__depth-layer hero__depth--mid\" style={{ y: useTransform(scrollY, [0, 1200], [0, 90]) }}>
          {crystals.map((c) => (
            <motion.div
              key={c.id}
              className=\"hero__crystal\"
              style={{
                width: c.size,
                height: c.size * 1.7,
                left: c.x,
                top: c.y,
                rotate: c.rotate,
              }}
              animate={{
                rotate: [c.rotate, c.rotate + 18, c.rotate - 12, c.rotate],
                y: [0, -25, 0],
              }}
              transition={{
                duration: 11 + c.id * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
          <div className=\"hero__nilavilakku\" style={{ right: '12%', top: '18%' }} />
          <div className=\"hero__nilavilakku\" style={{ left: '15%', bottom: '25%', opacity: 0.35, transform: 'scale(0.7)' }} />
        </div>

        <motion.div className=\"hero__depth-layer hero__depth--near\" style={{ y: contentY, opacity }}>
          <div className=\"hero__particles\" aria-hidden=\"true\">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.span
                key={i}
                className=\"hero__particle\"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: Math.random() * 4 + 1,
                  height: Math.random() * 4 + 1,
                  opacity: Math.random() * 0.5 + 0.15,
                }}
                animate={{
                  y: [0, -(Math.random() * 120 + 60)],
                  x: [0, (Math.random() - 0.5) * 80],
                  opacity: [0, Math.random() * 0.6, 0],
                }}
                transition={{
                  duration: Math.random() * 10 + 7,
                  repeat: Infinity,
                  delay: Math.random() * 6,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          <div className=\"hero__monsoon-drips\" aria-hidden=\"true\">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className=\"hero__monsoon-drip\"
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${3 + Math.random() * 3}s`,
                }}
              />
            ))}
          </div>

          <div className=\"hero__lotus-container\" aria-hidden=\"true\">
            {['🪷', '🌸', '🌺'].map((emoji, i) => (
              <span
                key={i}
                className=\"hero__lotus\"
                style={{
                  left: `${15 + i * 30}%`,
                  top: `${60 + Math.random() * 25}%`,
                  animationDelay: `${i * 1.5}s`,
                  fontSize: `${3 + Math.random() * 2}rem`,
                }}
              >
                {emoji}
              </span>
            ))}
          </div>

          <div className=\"hero__content\">
            <motion.div
              className=\"hero__badge\"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className=\"hero__badge-dot\" />
              <span>Kerala Ayurvedic Wellness</span>
            </motion.div>

            <motion.h1
              className=\"hero__title\"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
            >
              <span className=\"hero__title-line\">Ancient Healing,</span>
              <span className=\"hero__title-line\"><em className=\"hero__title-em\">Kerala Soul</em></span>
            </motion.h1>

            <motion.p
              className=\"hero__description\"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.9 }}
            >
              Experience the timeless wisdom of Ayurveda along the serene backwaters of Kerala.
              Ancient therapies, sacred oils, and holistic rejuvenation await.
            </motion.p>

            <motion.div
              className=\"hero__actions\"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9 }}
            >
              <a href=\"#contact\" className=\"btn btn--accent btn--lg\">Begin Your Journey</a>
              <a href=\"#services\" className=\"btn btn--ghost btn--lg\">Explore Therapies</a>
            </motion.div>

            <motion.div
              className=\"hero__scroll-indicator\"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 1 }}
            >
              <div className=\"hero__scroll-mouse\">
                <div className=\"hero__scroll-wheel\" />
              </div>
              <span>Scroll to discover</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}