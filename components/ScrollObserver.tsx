'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !reduceMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((item) => observer.observe(item));

      return () => {
        revealItems.forEach((item) => observer.unobserve(item));
      };
    } else {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }
  }, [pathname]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.innerWidth > 760) {
            document.querySelectorAll('[data-depth]').forEach((elem) => {
              const element = elem as HTMLElement;
              const rect = element.getBoundingClientRect();
              const centerDelta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
              const depth = Number(element.dataset.depth || 0);
              const shift = Math.max(-12, Math.min(12, centerDelta * -18 * depth * 10));

              if (element.classList.contains('hero-visual')) {
                element.style.transform = `translate3d(0, ${shift}px, 0) rotateY(${centerDelta * -1.1}deg)`;
              } else {
                element.style.transform = `perspective(1100px) translate3d(0, ${shift}px, 0) rotateX(${centerDelta * 0.65}deg)`;
              }
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null;
}
