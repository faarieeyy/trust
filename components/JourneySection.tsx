'use client';

import { useState, useEffect, useRef } from 'react';

const chapters = [
  {
    date: 'Around 2009 · A kindness in motion',
    title: (
      <>
        It began with<br />
        <em>not looking away.</em>
      </>
    ),
    text: 'On her way to work on Kozhikode’s SM Street, Rani would stop to offer food, water or whatever help she could to people living on the streets. The work began long before the Trust had a name.',
    image: '/assets/founder-with-mother.webp',
    alt: 'Rani sharing a moment with an elderly woman',
    label: 'A relationship, not a transaction.',
  },
  {
    date: 'A turning point · Tali Temple',
    title: (
      <>
        A meal found<br />
        <em>its way.</em>
      </>
    ),
    text: 'After an elderly care home had to close, food offered by Tali Temple brought Rani back to service. She and two student volunteers shared the meal with people waiting nearby.',
    image: '/assets/food-preparation.webp',
    alt: 'Food prepared for a community distribution',
    label: 'The first meal at Tali Temple.',
  },
  {
    date: '2017 · A wider circle of care',
    title: (
      <>
        One day at<br />
        <em>a time.</em>
      </>
    ),
    text: 'Rani cooked again the next day. The food distribution continued, and volunteers and donors joined the work. Aashritha was formally registered in 2017.',
    image: '/assets/equipment-support.webp',
    alt: 'Medical equipment being distributed to people in need',
    label: 'A wider circle of care.',
  },
];

export default function JourneySection() {
  const [currentStep, setCurrentStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const journey = trackRef.current;
      if (!journey || window.innerWidth <= 760) return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      const rect = journey.getBoundingClientRect();
      const travel = Math.max(1, journey.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / travel));
      const step = Math.min(2, Math.floor(raw * 3));
      setCurrentStep(step);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeChapter = chapters[currentStep];

  return (
    <section className="journey-section" id="journey" aria-labelledby="journey-title">
      <div className="journey-track" ref={trackRef}>
        <div className="journey-sticky">
          <div className="journey-topline">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot"></span> The journey of Rani
            </p>
            <span className="journey-counter">
              <b className="counter-current">0{currentStep + 1}</b>
              <i></i>03
            </span>
          </div>

          <div className="journey-grid">
            <div className="journey-copy">
              <p className="journey-date">{activeChapter.date}</p>
              <h2 id="journey-title">{activeChapter.title}</h2>
              <p className="journey-description">{activeChapter.text}</p>
              <div className="journey-steps" aria-label="Founder story chapters">
                {[0, 1, 2].map((stepIdx) => (
                  <button
                    key={stepIdx}
                    type="button"
                    className={`journey-step ${currentStep === stepIdx ? 'is-active' : ''}`}
                    onClick={() => setCurrentStep(stepIdx)}
                    style={{ cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', color: 'inherit' }}
                  >
                    0{stepIdx + 1}
                  </button>
                ))}
              </div>
              <p className="journey-hint">
                Keep scrolling to follow the story <span aria-hidden="true">↓</span>
              </p>
            </div>

            <div className="journey-visual" aria-live="polite">
              {chapters.map((chap, idx) => (
                <div
                  key={idx}
                  className={`journey-photo ${currentStep === idx ? 'is-active' : ''}`}
                >
                  <img src={chap.image} alt={chap.alt} loading="lazy" />
                  <span className="photo-label">{chap.label}</span>
                </div>
              ))}
              <div className="journey-photo-frame" aria-hidden="true"></div>
              <div className="journey-seal" aria-hidden="true">
                <span>
                  care
                  <br />
                  continues
                </span>
                <b>✳</b>
              </div>
            </div>
          </div>

          <div className="journey-bottom">
            <span>From one person to a community</span>
            <span className="journey-rule"></span>
            <span className="journey-bottom-copy">Aashritha Charitable Trust · Est. 2017</span>
          </div>
        </div>
      </div>

      <div className="journey-content">
        <article>
          <p className="journey-date">01</p>
          <h3>It began with not looking away.</h3>
          <p>
            Rani’s charitable work began around 2009, when she would stop on her way to work to help hungry people and those
            living on the street.
          </p>
        </article>
        <article>
          <p className="journey-date">02 · Tali Temple</p>
          <h3>A meal found its way.</h3>
          <p>
            After a home for elderly women had to close, food offered by Tali Temple brought Rani back to service. She and two
            student volunteers shared the meal with people waiting nearby.
          </p>
        </article>
        <article>
          <p className="journey-date">03 · Since then</p>
          <h3>One day at a time.</h3>
          <p>
            The next day, Rani cooked again. The food distribution continued, and over time volunteers and donors joined the
            work. Aashritha was formally registered in 2017.
          </p>
        </article>
      </div>
    </section>
  );
}
