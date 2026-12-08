'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PICS_ARCHIVE } from '@/data/picsGallery';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category:
    | 'Outreach & Meals'
    | 'Medical Equipment'
    | 'Community & Elders'
    | 'Field Archive'
    | 'Paper Cuttings';
  location: string;
  featured?: boolean;
  portrait?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'temple-handover',
    src: '/assets/gallery/temple-support-handover.webp',
    alt: 'Rani and community supporters receiving a contribution outside Tali Temple in Kozhikode',
    title: 'Community support at Tali Temple',
    category: 'Community & Elders',
    location: 'Tali Temple · Kozhikode',
    featured: true,
  },
  {
    id: 'equipment-delivery',
    src: '/assets/gallery/equipment-delivery.webp',
    alt: 'Volunteer loading a hospital bed onto a pickup vehicle for free patient delivery',
    title: 'Hospital bed & equipment dispatch',
    category: 'Medical Equipment',
    location: 'Pulse of Life · Across Kerala',
  },
  {
    id: 'street-outreach',
    src: '/assets/gallery/street-outreach.webp',
    alt: 'Rani offering assistance directly to a beneficiary on the street in Kozhikode',
    title: 'Personal street outreach',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Daily Service',
    portrait: true,
  },
  {
    id: 'banyan-tree-care',
    src: '/assets/gallery/banyan-tree-care.webp',
    alt: 'Rani sitting and talking warmly with an elderly woman under a banyan tree',
    title: 'Listening under the banyan tree',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode',
  },
  {
    id: 'community-gathering',
    src: '/assets/gallery/community-gathering.webp',
    alt: 'Rani addressing women and community members at an Aashritha welfare gathering',
    title: 'Community welfare gathering',
    category: 'Community & Elders',
    location: 'Kozhikode · Community Welfare',
  },
  {
    id: 'dialysis-patient-aid',
    src: '/assets/gallery/dialysis-patient-aid.webp',
    alt: 'Direct financial and medical support handed over to a dialysis patient at the hospital',
    title: 'Hospital & dialysis patient aid',
    category: 'Medical Equipment',
    location: 'Medical Aid · Patient Support',
    portrait: true,
  },
  {
    id: 'monsoon-aid',
    src: '/assets/gallery/monsoon-aid.webp',
    alt: 'Rani delivering essential medicine to a beneficiary in a yellow raincoat during the rains',
    title: 'Care in every season',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Monsoon Outreach',
    portrait: true,
  },
  {
    id: 'family-aid-handover',
    src: '/assets/gallery/family-aid-handover.webp',
    alt: 'Rani and trust supporters extending direct assistance to a family',
    title: 'Family welfare assistance',
    category: 'Community & Elders',
    location: 'Kozhikode · Family Support',
    portrait: true,
  },
  {
    id: 'hospital-bed-transport',
    src: '/assets/gallery/hospital-bed-transport.webp',
    alt: 'Hospital bed loaded onto a transport vehicle for free home delivery across Kerala',
    title: 'Doorstep medical bed delivery',
    category: 'Medical Equipment',
    location: 'Pulse of Life · Across Kerala',
  },
  {
    id: 'anniversary-celebration',
    src: '/assets/gallery/anniversary-celebration.webp',
    alt: 'Rani speaking at Aashritha Charitable Trust 7th Anniversary celebration in Palayam, Kozhikode',
    title: '7th Anniversary & Aid Distribution',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode',
  },
  {
    id: 'student-volunteers',
    src: '/assets/gallery/student-volunteers.webp',
    alt: 'Rani standing with young Aashritha student volunteers wearing trust ID cards',
    title: 'Rani with student volunteers',
    category: 'Community & Elders',
    location: 'Volunteers · Kozhikode',
  },
  {
    id: 'elder-ration-kit',
    src: '/assets/gallery/elder-ration-kit.webp',
    alt: 'Volunteers handing a ration and grocery kit to an elderly woman at her home',
    title: 'Home ration & grocery support',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Elder Care',
    portrait: true,
  },
  {
    id: 'home-provision-support',
    src: '/assets/gallery/home-provision-support.webp',
    alt: 'Volunteers delivering provisions and assistance directly to a family home',
    title: 'Direct family provision delivery',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Home Visit',
    portrait: true,
  },
  {
    id: 'raincoat-distribution',
    src: '/assets/gallery/raincoat-distribution.webp',
    alt: 'Rani handing a raincoat to a street beneficiary during monsoon season',
    title: 'Monsoon raincoat distribution',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Street Care',
    portrait: true,
  },
  {
    id: 'car-meal-service',
    src: '/assets/gallery/car-meal-service.webp',
    alt: 'Aashritha volunteers in white shirts and caps serving hot meals from a car boot in Kozhikode',
    title: 'Hearts and Hunger meal drive',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Daily Meal Service',
  },
  {
    id: 'eye-camp-checkup',
    src: '/assets/gallery/eye-camp-checkup.webp',
    alt: 'Doctor conducting an eye examination at Aashritha’s free eye and cataract screening camp',
    title: 'Free eye & cataract screening camp',
    category: 'Community & Elders',
    location: 'Vellariyil Garden · Palayam',
    portrait: true,
  },
  {
    id: 'airbed-delivery',
    src: '/assets/gallery/airbed-delivery.webp',
    alt: 'Volunteer handing over a medical air bed to a beneficiary for patient care at home',
    title: 'Free air bed distribution',
    category: 'Medical Equipment',
    location: 'Pulse of Life · Patient Support',
    portrait: true,
  },
  {
    id: 'sapling-distribution',
    src: '/assets/gallery/sapling-distribution.webp',
    alt: 'Rani and volunteers holding saplings during Aashritha’s free tree sapling distribution',
    title: 'Free tree sapling distribution',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode',
  },
  {
    id: 'book-distribution',
    src: '/assets/gallery/book-distribution.webp',
    alt: 'Aashritha Charitable Trust free school book distribution event at Palayam, Kozhikode',
    title: 'Free school book distribution',
    category: 'Community & Elders',
    location: 'Vellariyil Garden · Palayam',
  },
  {
    id: 'drinking-water-temple',
    src: '/assets/gallery/drinking-water-temple.webp',
    alt: 'Rani and volunteers offering free drinking water to an elderly visitor outside the temple',
    title: 'Free drinking water drive',
    category: 'Outreach & Meals',
    location: 'Kozhikode · Community Care',
  },
  {
    id: 'drinking-water-station',
    src: '/assets/gallery/drinking-water-station.webp',
    alt: 'Volunteers beside Aashritha’s free drinking water dispenser station in Palayam',
    title: 'Palayam drinking water station',
    category: 'Outreach & Meals',
    location: 'Palayam · Kozhikode',
    portrait: true,
  },
  {
    id: 'office-logo-awards',
    src: '/assets/gallery/office-logo-awards.webp',
    alt: 'Illuminated Aashritha Charitable Trust logo and awards shelf inside the Palayam office',
    title: 'Aashritha Trust Office & Awards',
    category: 'Community & Elders',
    location: 'Vellariyil Garden · Palayam',
    portrait: true,
  },
  {
    id: 'office-entrance',
    src: '/assets/gallery/office-entrance.webp',
    alt: 'Entrance to Aashritha Charitable Trust office at Vellariyil Garden Building, Palayam',
    title: 'Trust Office Entrance, Palayam',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode 673002',
  },
  {
    id: 'office-inauguration',
    src: '/assets/gallery/office-inauguration.webp',
    alt: 'Marigold garlands and ribbon-cutting setup for the Aashritha Trust office inauguration',
    title: 'Palayam Office Inauguration',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode',
    portrait: true,
  },
  {
    id: 'office-lamp-gathering',
    src: '/assets/gallery/office-lamp-gathering.webp',
    alt: 'Rani and guests gathered around the lit brass lamp inside the Palayam office',
    title: 'Lamp lighting at the Palayam office',
    category: 'Community & Elders',
    location: 'Vellariyil Garden · Palayam',
  },
  {
    id: 'walker-handover',
    src: '/assets/gallery/walker-handover.webp',
    alt: 'Rani handing over a mobility walker to a beneficiary inside the Aashritha office',
    title: 'Free mobility walker support',
    category: 'Medical Equipment',
    location: 'Pulse of Life · Kozhikode',
    portrait: true,
  },
  {
    id: 'eye-camp-vision-test',
    src: '/assets/gallery/eye-camp-vision-test.webp',
    alt: 'Optometrists checking an elderly patient’s eyesight during an Aashritha eye camp',
    title: 'Vision screening at eye camp',
    category: 'Community & Elders',
    location: 'Community Welfare · Health Camp',
    portrait: true,
  },
  {
    id: 'eye-camp-trial-lens',
    src: '/assets/gallery/eye-camp-trial-lens.webp',
    alt: 'Optometrist fitting trial lenses for a young beneficiary at Aashritha’s eye camp',
    title: 'Trial lens eye checkup',
    category: 'Community & Elders',
    location: 'Free Eye Camp · Palayam',
    portrait: true,
  },
  {
    id: 'eye-camp-team',
    src: '/assets/gallery/eye-camp-team.webp',
    alt: 'Rani with optometrists and community members outside the Palayam office during the eye camp',
    title: 'Eye camp medical & volunteer team',
    category: 'Community & Elders',
    location: 'Palayam · Kozhikode',
  },
  {
    id: 'office-aid-woman',
    src: '/assets/gallery/office-aid-woman.webp',
    alt: 'Rani handing over medical care supplies to a woman beneficiary at the Palayam office',
    title: 'Office care & aid handover',
    category: 'Medical Equipment',
    location: 'Palayam Office · Kozhikode',
    portrait: true,
  },
  {
    id: 'office-aid-elder',
    src: '/assets/gallery/office-aid-elder.webp',
    alt: 'Rani with an elder supporter handing over medical assistance at the Aashritha office',
    title: 'Supporter & elder care moment',
    category: 'Community & Elders',
    location: 'Palayam Office · Kozhikode',
    portrait: true,
  },
  {
    id: 'rani-award-ceremony',
    src: '/assets/gallery/rani-award-ceremony.webp',
    alt: 'Founder Rani Sivadas receiving a community service recognition award in Kozhikode',
    title: 'Community service recognition',
    category: 'Community & Elders',
    location: 'Kozhikode · Honour & Recognition',
  },
  {
    id: 'pulse-of-life-notice',
    src: '/assets/gallery/pulse-of-life-notice.webp',
    alt: 'Official Aashritha Charitable Trust Pulse of Life and Little Lives programme notice',
    title: 'Pulse of Life & Little Lives notice',
    category: 'Paper Cuttings',
    location: 'Press & Programme Notices',
    portrait: true,
  },
  ...PICS_ARCHIVE,
];

const CATEGORIES = [
  'All',
  'Community & Elders',
  'Field Archive',
  'Medical Equipment',
  'Outreach & Meals',
  'Paper Cuttings',
] as const;

const PAGE_SIZE = 24;

export default function GalleryShowcase({
  mode = 'home',
  extraItems = [],
}: {
  mode?: 'home' | 'full';
  extraItems?: GalleryItem[];
}) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [visibleLimit, setVisibleLimit] = useState<number>(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allItems = [...GALLERY_ITEMS, ...extraItems];

  const categoryCounts: Record<(typeof CATEGORIES)[number], number> = {
    All: allItems.length,
    'Community & Elders': allItems.filter((i) => i.category === 'Community & Elders').length,
    'Field Archive': allItems.filter((i) => i.category === 'Field Archive').length,
    'Medical Equipment': allItems.filter((i) => i.category === 'Medical Equipment').length,
    'Outreach & Meals': allItems.filter((i) => i.category === 'Outreach & Meals').length,
    'Paper Cuttings': allItems.filter((i) => i.category === 'Paper Cuttings').length,
  };

  const categoryFiltered =
    activeCategory === 'All'
      ? allItems
      : allItems
          .filter((item) => item.category === activeCategory)
          .sort((a, b) => {
            if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
            return a.title.localeCompare(b.title, undefined, { numeric: true });
          });

  const filteredItems =
    mode === 'home' ? categoryFiltered.slice(0, 4) : categoryFiltered;

  const visibleItems =
    mode === 'home' ? filteredItems : filteredItems.slice(0, visibleLimit);
  const bentoItems = visibleItems.slice(0, 4);
  const restItems = mode === 'full' ? visibleItems.slice(4) : [];
  const hasMore = mode === 'full' && visibleItems.length < filteredItems.length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  const renderPhotoCard = (item: GalleryItem, idx: number, extraClass = '') => (
    <button
      key={item.id}
      type="button"
      className={`gallery-card ${extraClass} ${item.portrait ? 'gallery-card-portrait' : ''}`}
      onClick={() => setLightboxIndex(idx)}
      aria-label={`View photo: ${item.title}`}
    >
      <img src={item.src} alt={item.alt} loading="lazy" />
      <div className="gallery-card-scrim" aria-hidden="true"></div>
      <div className="gallery-card-caption">
        <span className="gallery-card-tag">{item.category}</span>
        <strong>{item.title}</strong>
        <small>{item.location}</small>
      </div>
      <span className="gallery-card-zoom" aria-hidden="true">
        ↗
      </span>
    </button>
  );

  return (
    <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
      <div className="section-sketch gallery-sketch-l" aria-hidden="true">
        <svg className="sketch-draw-svg" viewBox="0 0 110 90" fill="none">
          <rect x="18" y="24" width="62" height="44" rx="8" stroke="currentColor" strokeWidth="2" />
          <circle cx="49" cy="46" r="12" stroke="currentColor" strokeWidth="2" />
          <path d="M36 24 L 42 15 L 56 15 L 62 24" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="70" cy="34" r="3" fill="var(--gold)" />
        </svg>
        <span className="scribble-note">Real stories</span>
      </div>
      <div className="section-sketch gallery-sketch-r" aria-hidden="true">
        <span className="scribble-note">127+ moments</span>
        <svg className="sketch-draw-svg" viewBox="0 0 120 80" fill="none">
          <path d="M16 48 Q 42 18 68 42 T 108 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 6" />
          <path d="M96 22 L 110 27 L 102 39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="gallery-header gallery-header-centered">
        <p className="eyebrow">
          <span className="eyebrow-dot"></span> Moments in the field
        </p>
        <h2 id="gallery-title">
          Real people. <em>Moments of care.</em>
        </h2>
        <p className="gallery-subtitle">
          Everyday moments from Kozhikode and across Kerala—delivering medical equipment, sharing daily meals, and standing beside elders and families.
        </p>
        <div className="gallery-filters" role="tablist" aria-label="Filter gallery by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`gallery-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setVisibleLimit(PAGE_SIZE);
                setLightboxIndex(null);
              }}
            >
              {cat} ({categoryCounts[cat]})
            </button>
          ))}
        </div>
      </div>

      {bentoItems.length >= 4 ? (
        <div className="gallery-bento">
          {/* Col 1, Row 1: Dark Navy Stat Card */}
          <div className="gallery-stat-card gallery-bento-stat-1">
            <strong>100+</strong>
            <span>Daily Meals Served</span>
          </div>

          {/* Col 1, Row 2: Bottom-left Photo */}
          {renderPhotoCard(bentoItems[1], 1, 'gallery-bento-photo-2')}

          {/* Col 2, Rows 1-2: Tall Center Hero Photo */}
          {renderPhotoCard(bentoItems[0], 0, 'gallery-bento-hero')}

          {/* Cols 3-4, Row 1: Top-right Wide Photo */}
          {renderPhotoCard(bentoItems[2], 2, 'gallery-bento-wide')}

          {/* Col 3, Row 2: Dark Navy Stat Card */}
          <div className="gallery-stat-card gallery-bento-stat-2">
            <strong>14</strong>
            <span>Districts Reached</span>
          </div>

          {/* Col 4, Row 2: Bottom-right Photo */}
          {renderPhotoCard(bentoItems[3], 3, 'gallery-bento-photo-4')}
        </div>
      ) : (
        <div className="gallery-grid gallery-grid-full">
          {bentoItems.map((item, idx) => renderPhotoCard(item, idx))}
        </div>
      )}

      {mode === 'home' && (
        <div className="gallery-more-bar">
          <Link className="button button-blue" href="/gallery">
            Explore full gallery ({GALLERY_ITEMS.length} photos) <span aria-hidden="true">↗</span>
          </Link>
        </div>
      )}

      {restItems.length > 0 && (
        <div className="gallery-grid gallery-grid-full gallery-grid-rest">
          {restItems.map((item, idx) => renderPhotoCard(item, idx + 4))}
        </div>
      )}

      {hasMore && (
        <div className="gallery-more-bar">
          <button
            type="button"
            className="button button-blue"
            onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
          >
            Load more photos ({filteredItems.length - visibleItems.length} remaining){' '}
            <span aria-hidden="true">↓</span>
          </button>
          <button
            type="button"
            className="gallery-show-all-btn"
            onClick={() => setVisibleLimit(filteredItems.length)}
          >
            Show all {filteredItems.length} photos
          </button>
        </div>
      )}

      {activePhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo preview"
            >
              ✕
            </button>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <div className="gallery-lightbox-meta">
              <div>
                <span className="gallery-card-tag">{activePhoto.category}</span>
                <h3>{activePhoto.title}</h3>
                <p>{activePhoto.location}</p>
              </div>
              <div className="gallery-lightbox-nav">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length))
                  }
                  aria-label="Next photo"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
