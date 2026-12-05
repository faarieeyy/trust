'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoRevealSelectors =
      '.reveal, .checker-card, .home-map-card, .home-invest-card, .gallery-stat-card, .gallery-bento .gallery-card, .roadmap-card, .roadmap-orb-photo, .contact-method';
    const revealItems = document.querySelectorAll(autoRevealSelectors);

    revealItems.forEach((node, index) => {
      const el = node as HTMLElement;
      if (!el.classList.contains('reveal')) {
        el.classList.add('anim-fade-up');
        el.style.transitionDelay = `${(index % 4) * 70}ms`;
      }
    });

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
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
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
    const header = document.querySelector('.site-header');

    const updateHeaderScroll = () => {
      if (!header) return;
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    if (reduceMotion) {
      return () => window.removeEventListener('scroll', updateHeaderScroll);
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.innerWidth > 760 && document.documentElement.dataset.introPhase !== 'video') {
            document.querySelectorAll('[data-depth]').forEach((elem) => {
              const element = elem as HTMLElement;
              if (element.dataset.tilting === 'true') return;
              const rect = element.getBoundingClientRect();
              const centerDelta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
              const depth = Number(element.dataset.depth || 0);
              const shift = Math.max(-14, Math.min(14, centerDelta * -20 * depth * 10));

              if (element.classList.contains('hero-visual')) {
                element.style.transform = `translate3d(0, ${shift}px, 0) rotateY(${centerDelta * -1.4}deg)`;
              } else {
                element.style.transform = `perspective(1100px) translate3d(0, ${shift}px, 0) rotateX(${centerDelta * 0.75}deg)`;
              }
            });

            document.querySelectorAll('[data-text-depth]').forEach((elem) => {
              const element = elem as HTMLElement;
              const rect = element.getBoundingClientRect();
              const centerDelta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
              const depth = Number(element.dataset.textDepth || 0);
              const shiftY = Math.max(-18, Math.min(18, centerDelta * -26 * depth));
              element.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Interactive 3D tilt + glass specular spotlight on hover-capable devices
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: Array<() => void> = [];

    if (canHover) {
      const tiltTargets = document.querySelectorAll(
        '.program-card, .checker-card, .home-map-card, .home-invest-card, .gallery-stat-card, .roadmap-card, .reg-card, .reg-primary-badge, .future-card, .connect-card, .contact-form-panel, .impact-stat, .service-detail-image, .timeline-photo, .hero-visual, .subpage-visual, .contact-hero-visual'
      );

      tiltTargets.forEach((node) => {
        const el = node as HTMLElement;
        const isSubtle =
          el.classList.contains('hero-visual') ||
          el.classList.contains('subpage-visual') ||
          el.classList.contains('contact-hero-visual') ||
          el.classList.contains('contact-form-panel') ||
          el.classList.contains('service-detail-image') ||
          el.classList.contains('timeline-photo');
        const maxTilt = isSubtle ? 3.8 : 5.8;

        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - y) * maxTilt * 2;
          const ry = (x - 0.5) * maxTilt * 2;

          el.dataset.tilting = 'true';
          el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
          el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
          el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
        };

        const onLeave = () => {
          delete el.dataset.tilting;
          el.style.removeProperty('transform');
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
        };

        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      window.removeEventListener('scroll', updateHeaderScroll);
      window.removeEventListener('scroll', handleScroll);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
