import type { Metadata } from 'next';
import Link from 'next/link';
import ServicesShowcase from '@/components/ServicesShowcase';

export const metadata: Metadata = {
  title: 'Our Services | Aashritha Charitable Trust',
  description:
    'Explore Aashritha Charitable Trust’s active food, medical equipment, child healthcare and community programmes.',
};

export default function ServicesPage() {
  return (
    <main>
      {/* Full-bleed Photographic Top Banner (Reference-inspired) */}
      <section className="svc-banner-hero section-pad">
        <div className="svc-banner-bg" aria-hidden="true">
          <img src="/assets/equipment-support.webp" alt="" />
          <div className="svc-banner-scrim"></div>
        </div>

        <div className="svc-banner-inner">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Our Services &amp; Programmes
          </p>
          <h1>
            Humanitarian <em>Programmes</em>
          </h1>
          <p>
            At Aashritha Charitable Trust, we believe that everyone deserves access to basic necessities, healthcare, dignity and a better quality of life, regardless of their financial circumstances.
          </p>
          <div className="svc-banner-actions">
            <a className="button button-yellow" href="#active-programmes">
              Explore all 6 programmes <span aria-hidden="true">↓</span>
            </a>
            <span className="svc-banner-note">Since 2017 · All beneficiary support is free</span>
          </div>
        </div>
      </section>

      {/* Intro Statement */}
      <section className="service-intro section-pad">
        <div className="service-intro-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Since 2017 · Compassion in action
          </p>
          <h2>
            Turning compassion
            <br />
            <em>into action.</em>
          </h2>
        </div>
        <div className="service-intro-note reveal">
          <p>
            Since our establishment in 2017, we have been committed to reaching people who are often overlooked by society. Through our various humanitarian programmes, we provide essential assistance to underprivileged children, elderly women, persons with disabilities, homeless individuals and economically disadvantaged families.
          </p>
          <p style={{ marginTop: '14px' }}>
            Every programme represents our commitment to making a meaningful difference in someone&apos;s life. With the continued support of our donors, well-wishers and volunteers, we strive to turn compassion into action and bring hope to those who need it most.
          </p>
        </div>
      </section>

      {/* Kinetic Marquee + Alternating Photo-Masked Numeral Rows */}
      <ServicesShowcase />

      {/* Looking Ahead */}
      <section className="service-future section-pad">
        <div className="service-future-head reveal">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Looking ahead
          </p>
          <h2>
            Building the next
            <br />
            <em>spaces for care.</em>
          </h2>
          <p>These are planned initiatives still to be built, distinct from the Trust’s active programmes today. Aashritha currently supports elderly women referred through Kerala Police and the community.</p>
        </div>
        <div className="service-future-list">
          <Link href="/about#mission" className="future-link-card reveal">
            <span>01</span>
            <strong>Aashritha’s Aashrayalayam</strong>
            <small>Planned permanent residential home for 30 elderly mothers</small>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/about#mission" className="future-link-card reveal">
            <span>02</span>
            <strong>Integrated Physiotherapy &amp; Mental Wellbeing Centre</strong>
            <small>Accessible, affordable and free rehabilitation for children with cerebral palsy &amp; disabilities</small>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/about#mission" className="future-link-card reveal">
            <span>03</span>
            <strong>A dedicated food distribution centre</strong>
            <small>Planned facilities for hygienic preparation, storage, and dignified meal service</small>
            <i aria-hidden="true">↗</i>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta section-pad">
        <div className="page-cta-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Join the work
          </p>
          <h2>
            Help keep care
            <br />
            <em>within reach.</em>
          </h2>
        </div>
        <div className="page-cta-action reveal">
          <p>From one meal to a wider circle of care, Aashritha continues because people choose to stand together. Help make charitable giving a part of everyone’s life.</p>
          <Link className="button button-blue" href="/contact">
            Contact the Trust <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
