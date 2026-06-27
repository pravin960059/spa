import { useEffect, useRef, useState } from 'react';

export function useIntersectionObserver(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options;
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}

export function useStaggeredReveal(count, options = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px', stagger = 120 } = options;
  const [visibleCount, setVisibleCount] = useState(0);
  const containerRef = useRef(null);
  const [isContainerVisible, setIsContainerVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsContainerVisible(true);
          observer.unobserve(container);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!isContainerVisible || visibleCount >= count) return;
    const timer = setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, count));
    }, stagger);
    return () => clearTimeout(timer);
  }, [isContainerVisible, visibleCount, count, stagger]);

  return { containerRef, visibleCount, isContainerVisible };
}
