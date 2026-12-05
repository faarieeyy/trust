'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface Programme {
  num: string;
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2?: string;
  lead: string;
  body1: string;
  body2?: string;
  tags?: string[];
  fact?: { value: string; label: string };
  contribution: string;
  contactTopic: string;
  contactLabel: string;
  donateLabel: string;
  image: string;
  imageAlt: string;
  scribbleNote: string;
}

const PROGRAMMES: Programme[] = [
  {
    num: '01',
    id: 'pulse-of-life',
    eyebrow: 'Healthcare access · Active',
    titleLine1: 'Pulse of Life',
    lead: 'Giving people access to essential medical equipment and a better quality of life.',
    body1:
      'For many financially disadvantaged families, purchasing essential medical equipment can become a significant financial burden, especially when a family member requires long-term medical care or rehabilitation at home.',
    body2:
      'Through our Pulse of Life initiative, Aashritha Charitable Trust provides wheelchairs, hospital beds, airbeds, oxygen concentrators, BiPAP machines and other necessary medical equipment free of cost across Kerala.',
    tags: ['Wheelchairs', 'Hospital beds', 'Airbeds', 'Oxygen concentrators', 'BiPAP machines'],
    contribution:
      'Your donation can help a bedridden patient receive a hospital bed, give a person with mobility difficulties access to a wheelchair or provide essential respiratory support to someone who needs it.',
    contactTopic: 'Medical equipment support',
    contactLabel: 'Ask about equipment support',
    donateLabel: 'Contribute to Pulse of Life',
    image: '/assets/wheelchair-support.webp',
    imageAlt: 'Community members receiving free medical equipment',
    scribbleNote: 'Free across Kerala',
  },
  {
    num: '02',
    id: 'hearts-and-hunger',
    eyebrow: 'Food security · Since 2017',
    titleLine1: 'Hearts and Hunger',
    lead: 'A meal is more than food. It is care, dignity and hope.',
    body1:
      'Initiated in 2017, Hearts and Hunger distributes freshly prepared meals to homeless people, street dwellers and individuals experiencing hunger—reaching more than 150 people on active distribution days.',
    body2:
      'Our long-term vision is to establish a dedicated food distribution centre with proper facilities for food preparation, storage and serving in a safe, organised and dignified environment.',
    fact: { value: '150+', label: 'people reached on active distribution days · Since 2017' },
    contribution:
      'Your donation helps us arrange ingredients, prepare nutritious meals, maintain regular food distribution and extend this service to more people who struggle to afford their daily food.',
    contactTopic: 'Food distribution',
    contactLabel: 'Support the meal programme',
    donateLabel: 'Sponsor daily meals',
    image: '/assets/meal-service.webp',
    imageAlt: 'A volunteer handing food to a person in need',
    scribbleNote: '150+ meals daily',
  },
  {
    num: '03',
    id: 'little-lives',
    eyebrow: 'Child healthcare · Active',
    titleLine1: 'Little Lives',
    lead: 'Every child deserves a chance to live, grow and dream.',
    body1:
      'Through Little Lives, Aashritha Charitable Trust extends medical and financial assistance to underprivileged children requiring critical surgeries, specialised treatments and other essential medical interventions.',
    body2:
      'Every child supported through this programme represents a family given renewed hope during one of the most difficult periods of their lives.',
    fact: { value: 'Nearly ₹20 lakh', label: 'provided in child medical aid over two years' },
    contribution:
      "Your support can help a child undergo an essential surgery, receive specialised treatment or access medical care that would otherwise remain beyond the family's financial reach.",
    contactTopic: 'Little Lives child healthcare',
    contactLabel: 'Ask about Little Lives',
    donateLabel: 'Support Little Lives',
    image: '/assets/gallery/family-aid-handover.webp',
    imageAlt: 'Aashritha extending medical and family assistance',
    scribbleNote: 'Hope for every child',
  },
  {
    num: '04',
    id: 'aashrayalayam',
    eyebrow: 'Elder care & shelter · Active',
    titleLine1: 'Aashritha’s',
    titleLine2: 'Aashrayalayam',
    lead: 'A safe home, a caring hand and the dignity every mother deserves.',
    body1:
      'We provide care, protection and a home-like environment for destitute, abandoned and vulnerable elderly mothers—including women referred through Kerala Police—supporting accommodation, food, clothing and medical needs.',
    body2:
      'Our vision is to establish a fully equipped residential home for 30 elderly residents with nutritious food, healthcare, yoga, exercise and emotional support.',
    tags: ['Accommodation & food', 'Healthcare & yoga', 'Kerala Police referrals', '30-resident home vision'],
    contribution:
      'Your generosity can help us acquire land, construct a permanent shelter, arrange essential facilities and provide continuous care for elderly mothers who have nowhere else to turn.',
    contactTopic: 'Aashrayalayam elder care',
    contactLabel: 'Support Aashrayalayam',
    donateLabel: 'Contribute to the shelter',
    image: '/assets/gallery/banyan-tree-care.webp',
    imageAlt: 'Aashritha caring for destitute and abandoned elderly mothers',
    scribbleNote: 'Dignity for mothers',
  },
  {
    num: '05',
    id: 'rehabilitation-support',
    eyebrow: 'Rehabilitation · Active',
    titleLine1: 'Healthcare &',
    titleLine2: 'Rehabilitation Support',
    lead: 'Making quality rehabilitation accessible to those who need it most.',
    body1:
      'Children with cerebral palsy, persons with disabilities and individuals recovering from serious medical conditions often require continuous physiotherapy and rehabilitation to improve mobility and everyday functioning.',
    body2:
      'We aim to expand this support by establishing an Integrated Physiotherapy and Mental Wellbeing Centre providing accessible, affordable and, wherever possible, free treatment.',
    tags: ['Cerebral palsy care', 'Physiotherapy', 'Mental wellbeing', 'Disability support'],
    contribution:
      'Your donation can support therapy sessions, rehabilitation equipment, specialised treatment facilities and long-term care for children and individuals who need continuous support.',
    contactTopic: 'Healthcare and rehabilitation',
    contactLabel: 'Enquire about rehabilitation support',
    donateLabel: 'Fund therapy & rehab',
    image: '/assets/gallery/walker-handover.webp',
    imageAlt: 'Healthcare and rehabilitation support for patients and persons with disabilities',
    scribbleNote: 'Care & therapy',
  },
  {
    num: '06',
    id: 'community-welfare',
    eyebrow: 'Community welfare · Active',
    titleLine1: 'Community Welfare',
    titleLine2: 'Initiatives',
    lead: 'Building stronger communities through small acts of kindness.',
    body1:
      'Through our Community Welfare Initiatives, Aashritha extends educational assistance for children, school kits and essential supplies, emergency relief support, assistance to tribal communities, and medical camps.',
    body2:
      'By working closely with communities and identifying their requirements, we provide timely assistance and create opportunities for a better future.',
    fact: { value: '~200', label: 'attendees at a recent eye-testing camp · School kits & relief' },
    contribution:
      'Your support can provide educational materials to a child, essential supplies to a struggling family or emergency assistance to people facing unexpected hardships.',
    contactTopic: 'Community welfare or health camps',
    contactLabel: 'Partner on a community initiative',
    donateLabel: 'Support community welfare',
    image: '/assets/medical-camp.webp',
    imageAlt: 'A community eye-testing camp and welfare initiative',
    scribbleNote: 'Stronger communities',
  },
];

const MARQUEE_STRIP = [
  'Pulse of Life',
  'Hearts & Hunger',
  'Little Lives',
  'Aashritha’s Aashrayalayam',
  'Healthcare & Rehabilitation',
  'Community Welfare',
];

export default function ServicesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const rows = Array.from(root.querySelectorAll<HTMLElement>('.svc-process-row'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    );

    rows.forEach((r) => observer.observe(r));

    const onScroll = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const vh = window.innerHeight || 800;
      rows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        const center = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, center));
        const numWrap = row.querySelector<HTMLElement>('.svc-num-wrap');
        if (numWrap) {
          numWrap.style.transform = `translate3d(0, ${(clamped * -18).toFixed(1)}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* Kinetic 3-Band Marquee + Sliding Mosaic Strip (Video-inspired) */}
      <section className="svc-kinetic-band" aria-label="Programmes ticker">
        <div className="svc-marquee-row svc-marquee-dark">
          <div className="svc-marquee-track">
            {[...MARQUEE_STRIP, ...MARQUEE_STRIP, ...MARQUEE_STRIP].map((label, idx) => (
              <span key={`m1-${idx}`}>
                {label} <b>·</b>
              </span>
            ))}
          </div>
        </div>
        <div className="svc-marquee-row svc-marquee-light">
          <div className="svc-marquee-track svc-marquee-reverse">
            {[...MARQUEE_STRIP, ...MARQUEE_STRIP, ...MARQUEE_STRIP].map((label, idx) => (
              <span key={`m2-${idx}`}>
                {label} <b>·</b>
              </span>
            ))}
          </div>
        </div>
        <div className="svc-marquee-row svc-marquee-dark">
          <div className="svc-marquee-track">
            {[...MARQUEE_STRIP, ...MARQUEE_STRIP, ...MARQUEE_STRIP].map((label, idx) => (
              <span key={`m3-${idx}`}>
                {label} <b>·</b>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Photo-Masked Numeral Rows (Reference Image-inspired) */}
      <section className="svc-process-list section-pad" id="active-programmes">
        {PROGRAMMES.map((prog, index) => {
          const isEven = index % 2 === 1;
          const clipId = `svc-clip-${prog.num}`;
          return (
            <article
              key={prog.id}
              id={prog.id}
              className={`svc-process-row ${isEven ? 'svc-process-reverse' : ''}`}
            >
              <div className="svc-process-copy">
                <p className="eyebrow">
                  <span className="eyebrow-dot"></span> {prog.eyebrow}
                </p>
                <h2>
                  {prog.titleLine1}
                  {prog.titleLine2 && (
                    <>
                      <br />
                      {prog.titleLine2}
                    </>
                  )}
                </h2>
                <span className="svc-title-rule" aria-hidden="true"></span>
                <p className="svc-process-lead">{prog.lead}</p>
                <p>{prog.body1}</p>
                {prog.body2 && <p>{prog.body2}</p>}

                {prog.tags && (
                  <div className="service-tags">
                    {prog.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}

                {prog.fact && (
                  <div className="service-fact">
                    <strong>{prog.fact.value}</strong>
                    <span>{prog.fact.label}</span>
                  </div>
                )}

                <div className="service-contribution">
                  <strong>How your contribution helps</strong>
                  <p>{prog.contribution}</p>
                </div>

                <div className="service-actions">
                  <Link
                    className="inline-action"
                    href={`/contact?topic=${encodeURIComponent(prog.contactTopic)}#inquiry`}
                  >
                    {prog.contactLabel} <span aria-hidden="true">↗</span>
                  </Link>
                  <Link className="inline-action" href="/donate">
                    {prog.donateLabel} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>

              <div className="svc-num-wrap">
                <div className={`svc-scribble ${isEven ? 'svc-scribble-left' : 'svc-scribble-right'}`} aria-hidden="true">
                  <span className="scribble-note">{prog.scribbleNote}</span>
                  <svg viewBox="0 0 120 70" fill="none">
                    <path d="M12 46 C 32 14, 72 16, 102 44" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeDasharray="4 5" />
                    <path d="M90 46 L 104 46 L 100 32" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <svg
                  className="svc-num-svg"
                  viewBox="0 0 460 320"
                  role="img"
                  aria-label={`${prog.num} — ${prog.imageAlt}`}
                >
                  <defs>
                    <clipPath id={clipId}>
                      <text
                        x="230"
                        y="268"
                        textAnchor="middle"
                        fontFamily="var(--sans), Arial, sans-serif"
                        fontWeight="800"
                        fontSize="295"
                        letterSpacing="-14"
                      >
                        {prog.num}
                      </text>
                    </clipPath>
                  </defs>
                  {/* Subtle outline behind the masked photo */}
                  <text
                    x="230"
                    y="268"
                    textAnchor="middle"
                    fontFamily="var(--sans), Arial, sans-serif"
                    fontWeight="800"
                    fontSize="295"
                    letterSpacing="-14"
                    fill="rgba(9, 40, 95, 0.06)"
                  >
                    {prog.num}
                  </text>
                  <g clipPath={`url(#${clipId})`}>
                    <image
                      className="svc-masked-photo"
                      href={prog.image}
                      x="-20"
                      y="-20"
                      width="500"
                      height="360"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>
                </svg>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
