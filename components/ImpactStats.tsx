'use client';

import { useEffect, useRef, useState } from 'react';

export default function ImpactStats() {
  const bandRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [mealRange, setMealRange] = useState({ min: 70, max: 100 });
  const [aidLakhs, setAidLakhs] = useState(20);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setMealRange({
              min: Math.round(eased * 70),
              max: Math.round(eased * 100),
            });
            setAidLakhs(Math.max(1, Math.round(eased * 20)));
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div className="impact-inner" ref={bandRef}>
      <div className="impact-heading reveal">
        <span className="eyebrow eyebrow-light">Care in action</span>
        <h2>
          Small acts.
          <br />
          <em>Steady presence.</em>
        </h2>
      </div>
      <div className="impact-stat reveal">
        <strong>
          {mealRange.min}–{mealRange.max}
        </strong>
        <span>
          people receive a meal
          <br />
          each service day
        </span>
      </div>
      <div className="impact-stat reveal">
        <strong>Nearly ₹{aidLakhs}L</strong>
        <span>
          in medical aid for children
          <br />
          over the past two years
        </span>
      </div>
      <div className="impact-stat reveal">
        <strong>Across Kerala</strong>
        <span>
          medical equipment support,
          <br />
          now reaching Udupi too
        </span>
      </div>
    </div>
  );
}
