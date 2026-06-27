import { useEffect, useRef, useState } from 'react';

export function useParallax(speed = 0.5) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let rafId = null;
    let lastScrollY = window.scrollY;

    const update = () => {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;

      const currentTransform = element.style.transform || '';
      const match = currentTransform.match(/translateY\(([-\d.]+)px\)/);
      const currentY = match ? parseFloat(match[1]) : 0;
      const newY = currentY + delta * speed;

      element.style.transform = `translateY(${newY}px)`;
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return ref;
}

export function useParallaxHero() {
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!bg || !content) return;

    let rafId = null;

    const update = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      if (scrollY <= heroHeight) {
        const progress = scrollY / heroHeight;
        const bgY = scrollY * 0.35;
        const contentOpacity = 1 - progress * 1.8;
        const contentY = scrollY * 0.2;

        bg.style.transform = `translateY(${bgY}px) scale(${1 + progress * 0.08})`;
        content.style.opacity = Math.max(0, contentOpacity);
        content.style.transform = `translateY(${contentY}px)`;
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return { bgRef, contentRef };
}

export function useSmoothScroll() {
  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
}

export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mousePosition;
}
