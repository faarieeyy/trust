import type { Metadata } from 'next';
import Link from 'next/link';
import GalleryShowcase from '@/components/GalleryShowcase';
import { getExtraGalleryItems } from '@/lib/extraGallery';

export const metadata: Metadata = {
  title: 'Gallery | Aashritha Charitable Trust',
  description:
    'Photographs from Aashritha Charitable Trust’s daily meal service, medical equipment deliveries, health camps, and community outreach across Kerala.',
};

export default function GalleryPage() {
  return (
    <main>
      <section className="gallery-curve-hero">
        <div className="gallery-curve-banner section-pad">
          <div className="gallery-curve-bg" aria-hidden="true">
            <img src="/assets/gallery/anniversary-celebration.webp" alt="" />
            <div className="gallery-curve-scrim"></div>
          </div>

          <div className="gallery-curve-copy">
            <h1>
              Care seen in
              <br />
              everyday moments
            </h1>
            <p>
              A visual record of Aashritha’s work on the ground—delivering hospital beds and mobility aids, serving daily meals, and standing beside families across Kozhikode and Kerala.
            </p>
            <div className="gallery-curve-actions">
              <a className="gallery-curve-btn" href="#gallery">
                Browse Photos
              </a>
              <Link className="gallery-curve-link" href="/donate">
                Support this work <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="gallery-curve-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
              <path d="M0,12 C280,155 720,150 1120,42 C1280,-4 1380,4 1440,16 L1440,160 L0,160 Z" />
            </svg>
          </div>
        </div>

        <div className="gallery-curve-lower section-pad">
          <div className="gallery-curve-metrics">
            <div className="gallery-curve-stats">
              <div>
                <strong>127+</strong>
                <span>Field Photographs</span>
              </div>
              <div>
                <strong>100+</strong>
                <span>Daily Meals</span>
              </div>
              <div>
                <strong>14</strong>
                <span>Districts Reached</span>
              </div>
            </div>
            <div className="gallery-curve-wordmark" aria-hidden="true">
              Gallery
            </div>
          </div>

          <div className="gallery-curve-oval">
            <img
              src="/assets/gallery/eye-camp-trial-lens.webp"
              alt="Eye-testing camp specialist fitting trial lenses for a community member"
            />
          </div>
        </div>
      </section>

      <GalleryShowcase mode="full" extraItems={getExtraGalleryItems()} />

      <section className="page-cta section-pad">
        <div className="page-cta-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Be part of the story
          </p>
          <h2>
            Help create the
            <br />
            <em>next moment of care.</em>
          </h2>
        </div>
        <div className="page-cta-action reveal">
          <p>Support daily meals, medical equipment deliveries, or volunteer with our team on the ground.</p>
          <div className="connect-actions">
            <Link className="button button-blue" href="/donate">
              Donate online <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/contact?tab=volunteer#inquiry">
              Volunteer with us <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
