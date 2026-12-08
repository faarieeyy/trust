import Link from 'next/link';
import OpeningHero from '@/components/OpeningHero';
import GalleryShowcase from '@/components/GalleryShowcase';
import { getExtraGalleryItems } from '@/lib/extraGallery';

export default function HomePage() {
  return (
    <main className="home-editorial-canvas">
      {/* Scroll-Scrubbed Opening Video Hero */}
      <OpeningHero />

      {/* Hero (Reference-inspired Centered Editorial + Organic Blob Photo) */}
      <section className="home-ref-hero section-pad" id="main-hero" aria-labelledby="hero-title">
        {/* Left & Right Hand-Drawn Blue Scribbles */}
        <div className="hero-scribble hero-scribble-tl" aria-hidden="true">
          <span className="scribble-note">Serving since 2009</span>
          <svg viewBox="0 0 140 90" fill="none">
            <path d="M18 16 C 48 6, 72 34, 52 46 C 36 55, 28 36, 48 30 C 76 22, 102 44, 122 68" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M110 68 L 124 70 L 121 55" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="hero-scribble hero-scribble-tr" aria-hidden="true">
          <svg viewBox="0 0 130 95" fill="none">
            <path d="M62 28 C 62 18, 48 14, 42 24 C 36 14, 22 18, 22 28 C 22 42, 42 54, 42 54 C 42 54, 62 42, 62 28 Z" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M84 18 L 88 28 L 98 24 M94 42 L 106 44 M78 52 L 86 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 74 Q 58 64 114 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 6" />
          </svg>
          <span className="scribble-note">100% free care</span>
        </div>

        <div className="hero-scribble hero-scribble-bl" aria-hidden="true">
          <svg viewBox="0 0 120 110" fill="none">
            <path d="M22 86 C 18 54, 46 44, 56 64 C 66 84, 38 96, 30 72 C 20 44, 62 18, 98 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="102" cy="28" r="4" stroke="currentColor" strokeWidth="2" />
            <path d="M16 26 L 24 26 M20 22 L 20 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="scribble-note">Meals · Medical aid</span>
        </div>

        <div className="hero-scribble hero-scribble-br" aria-hidden="true">
          <span className="scribble-note">14 districts · Kerala</span>
          <svg viewBox="0 0 130 100" fill="none">
            <path d="M16 32 Q 36 14 56 32 T 96 32 T 118 26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M36 62 C 58 50, 88 54, 102 74" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M90 74 L 103 76 L 100 62" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="home-ref-hero-head">
          <h1 id="hero-title">
            CARE THAT REACHES
            <br />
            <em>PEOPLE EVERYWHERE</em>
          </h1>
          <div className="home-ref-hero-cta-wrap">
            <Link className="home-ref-pill" href="/donate">
              SUPPORT AASHRITHA
            </Link>
          </div>
        </div>

        <div className="home-ref-blob-stage">
          <svg
            className="hero-halo-sketch"
            viewBox="0 0 1240 580"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="620"
              cy="290"
              rx="590"
              ry="255"
              stroke="rgba(20, 99, 183, 0.2)"
              strokeWidth="1.8"
              strokeDasharray="10 10"
              transform="rotate(-1.8 620 290)"
            />
            <ellipse
              cx="620"
              cy="290"
              rx="570"
              ry="242"
              stroke="rgba(243, 195, 61, 0.42)"
              strokeWidth="1.5"
              strokeDasharray="4 14"
              transform="rotate(1.4 620 290)"
            />
          </svg>
          <svg
            className="home-ref-blob-svg"
            viewBox="0 0 1200 540"
            role="img"
            aria-label="Rani with elderly women supported by Aashritha Charitable Trust"
          >
            <defs>
              <clipPath id="home-hero-blob" clipPathUnits="userSpaceOnUse">
                <path d="M 65 95 C 190 15, 390 135, 600 95 C 810 55, 1020 -15, 1140 85 C 1205 140, 1190 365, 1120 455 C 1025 565, 815 470, 605 505 C 395 540, 195 565, 75 455 C -5 380, -10 145, 65 95 Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#home-hero-blob)">
              <image
                href="/assets/hero-care.webp"
                x="0"
                y="-20"
                width="1200"
                height="580"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </svg>
        </div>

        <div className="home-ref-hero-foot">
          <span>Serving with compassion since 2009 · Reg. No. 189/2017</span>
          <span>80G · 12A · FCRA · NITI Aayog · MSME · LEI · PAN · TAN</span>
        </div>
      </section>

      {/* 4x2 Checkerboard Programmes Grid (Reference-inspired) */}
      <section className="home-checker-section section-pad" id="work" aria-labelledby="work-title">
        <div className="section-sketch section-sketch-tr" aria-hidden="true">
          <span className="scribble-note">Compassion in motion</span>
          <svg className="sketch-draw-svg" viewBox="0 0 150 72" fill="none">
            <path d="M12 18 C 46 6, 86 12, 118 42 C 126 50, 134 56, 140 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M126 60 L 142 62 L 138 46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="home-checker-head">
          <h2 id="work-title">Our Programmes</h2>
          <p>
            At Aashritha Charitable Trust, everyone deserves access to basic necessities, healthcare, dignity and a better quality of life—free of charge.
          </p>
          <Link className="home-checker-btn" href="/services">
            Explore all <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-checker-marquee">
          {/* Row 1: Scrolls Left */}
          <div className="checker-marquee-viewport">
            <div className="checker-marquee-track">
              {[0, 1].map((dup) => (
                <div className="checker-marquee-group" key={`r1-${dup}`} aria-hidden={dup === 1}>
                  <Link href="/services#pulse-of-life" className="checker-card checker-stat">
                    <span className="checker-label">Pulse of Life</span>
                    <p className="checker-desc">Free wheelchairs, hospital beds, airbeds, oxygen concentrators &amp; BiPAP across Kerala.</p>
                    <div className="checker-metric">
                      <strong>400+</strong>
                      <small>Equipments Delivered</small>
                    </div>
                  </Link>

                  <Link href="/services#pulse-of-life" className="checker-card checker-photo">
                    <img src="/assets/equipment-support.webp" alt="Free medical equipment distribution across Kerala" loading="lazy" />
                  </Link>

                  <Link href="/services#hearts-and-hunger" className="checker-card checker-stat">
                    <span className="checker-label">Hearts &amp; Hunger</span>
                    <p className="checker-desc">Freshly prepared daily meals for homeless people and street dwellers since 2017.</p>
                    <div className="checker-metric">
                      <strong>100+</strong>
                      <small>Daily Meals Served</small>
                    </div>
                  </Link>

                  <Link href="/services#hearts-and-hunger" className="checker-card checker-photo">
                    <img src="/assets/meal-service.webp" alt="Hearts and Hunger daily meal service" loading="lazy" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="checker-marquee-viewport">
            <div className="checker-marquee-track checker-marquee-reverse">
              {[0, 1].map((dup) => (
                <div className="checker-marquee-group" key={`r2-${dup}`} aria-hidden={dup === 1}>
                  <Link href="/services#aashrayalayam" className="checker-card checker-photo">
                    <img src="/assets/gallery/banyan-tree-care.webp" alt="Aashritha supporting abandoned elderly mothers" loading="lazy" />
                  </Link>

                  <Link href="/services#little-lives" className="checker-card checker-stat">
                    <span className="checker-label">Little Lives</span>
                    <p className="checker-desc">Critical medical and surgical assistance for underprivileged children in need.</p>
                    <div className="checker-metric">
                      <strong>₹25L+</strong>
                      <small>Child Medical Aid</small>
                    </div>
                  </Link>

                  <Link href="/services#rehabilitation-support" className="checker-card checker-photo">
                    <img src="/assets/gallery/walker-handover.webp" alt="Healthcare and rehabilitation support" loading="lazy" />
                  </Link>

                  <Link href="/services#community-welfare" className="checker-card checker-stat">
                    <span className="checker-label">Community Welfare</span>
                    <p className="checker-desc">School kits, medical camps, rehabilitation &amp; support for vulnerable families.</p>
                    <div className="checker-metric">
                      <strong>14</strong>
                      <small>Districts Reached</small>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split Locations + Donate Today Showcase (Reference-inspired) */}
      <section className="home-split-section section-pad">
        <div className="home-split-col">
          <h2>Locations</h2>
          <div className="home-map-card">
            <div className="home-map-grid" aria-hidden="true">
              <span className="map-pin" style={{ left: '22%', top: '34%' }}></span>
              <span className="map-pin" style={{ left: '48%', top: '24%' }}></span>
              <span className="map-pin" style={{ left: '66%', top: '42%' }}></span>
              <span className="map-pin" style={{ left: '38%', top: '56%' }}></span>
            </div>
            <div className="home-map-copy">
              <strong>Kozhikode / Across Kerala</strong>
              <p>Rooted in Palayam, Kozhikode—delivering medical equipment across all 14 districts of Kerala and extending support to Udupi.</p>
            </div>
          </div>
        </div>

        <div className="home-split-col">
          <h2>Testimonials &amp; Support</h2>
          <div className="home-invest-card">
            <div className="home-invest-title">
              STAND
              <br />
              WITH US
              <br />
              TODAY
            </div>
            <p className="home-invest-quote">
              “No one should have to suffer without a meal.” — Rani, Founder
            </p>
            <div className="home-invest-actions">
              <Link className="button button-yellow" href="/donate">
                Donate online <span aria-hidden="true">↗</span>
              </Link>
              <Link className="home-invest-link" href="/about">
                Read Rani’s story ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Registrations & Legal Compliance */}
      <section className="registrations-section section-pad" id="registrations" aria-labelledby="registrations-title">
        <div className="section-sketch section-sketch-tl" aria-hidden="true">
          <svg className="sketch-draw-svg" viewBox="0 0 120 80" fill="none">
            <circle cx="42" cy="40" r="24" stroke="currentColor" strokeWidth="1.8" strokeDasharray="5 5" />
            <path d="M32 40 L 40 48 L 54 32" stroke="var(--gold)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M74 34 Q 96 24 114 38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="scribble-note">Verified trust</span>
        </div>
        <div className="registrations-header reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Official Registrations &amp; Compliance
            </p>
            <h2 id="registrations-title">
              Officially registered.
              <br />
              <em>Trusted &amp; accountable.</em>
            </h2>
          </div>
          <div className="reg-primary-badge">
            <span className="reg-primary-label">Trust Registration</span>
            <strong>Reg. No. 189/2017</strong>
            <small>Registered Charitable Trust · Kozhikode, Kerala</small>
          </div>
        </div>

        <div className="registrations-grid">
          <div className="reg-card reg-card-featured reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Tax Exemption</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>80G</strong>
            <p>Eligible for tax-deductible donor contributions under Section 80G of the Income Tax Act.</p>
          </div>
          <div className="reg-card reg-card-featured reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Non-Profit Status</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>12A</strong>
            <p>Registered under Section 12A of the Income Tax Act as a recognised charitable trust.</p>
          </div>
          <div className="reg-card reg-card-featured reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Global Support</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>FCRA</strong>
            <p>Foreign Contribution Regulation Act registration for receiving international charitable aid.</p>
          </div>
          <div className="reg-card reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Government Portal</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>NITI Aayog</strong>
            <p>Enrolled with NITI Aayog (NGO Darpan) for national transparency.</p>
          </div>
          <div className="reg-card reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Global Entity ID</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>LEI</strong>
            <p>Legal Entity Identifier registered for verified financial compliance.</p>
          </div>
          <div className="reg-card reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Income Tax ID</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>PAN</strong>
            <p>Permanent Account Number registered for statutory tax filings.</p>
          </div>
          <div className="reg-card reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Tax Deduction ID</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>TAN</strong>
            <p>Tax Deduction and Collection Account Number registered.</p>
          </div>
          <div className="reg-card reveal">
            <div className="reg-card-top">
              <span className="reg-tag">Udyam Registration</span>
              <span className="reg-status">Verified</span>
            </div>
            <strong>MSME</strong>
            <p>Registered under the Ministry of Micro, Small &amp; Medium Enterprises (Udyam).</p>
          </div>
        </div>
      </section>

      {/* Field Gallery */}
      <GalleryShowcase mode="home" extraItems={getExtraGalleryItems()} />

      {/* Connect Section */}
      <section className="connect-section section-pad" id="connect" aria-labelledby="connect-title">
        <div className="connect-sketch-bridge" aria-hidden="true">
          <svg className="sketch-draw-svg" viewBox="0 0 220 110" fill="none">
            <path d="M12 84 C 66 22, 134 18, 198 56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 7" />
            <path d="M186 58 L 202 58 L 195 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 20 L 104 30 M112 16 L 114 26 M86 28 L 94 34" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="connect-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Be part of the work
          </p>
          <h2 id="connect-title">
            Care grows
            <br />
            <em>when we share it.</em>
          </h2>
          <p>
            From one meal to a wider circle of care, Aashritha continues because people choose to stand together. Every contribution helps keep support within reach and brings the Trust closer to a permanent home, accessible rehabilitation, and a dedicated place to serve meals.
          </p>
          <div className="connect-actions">
            <Link className="button button-blue" href="/donate">
              Donate online <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/contact?tab=volunteer#inquiry">
              Volunteer <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/contact?tab=csr#inquiry">
              CSR partnership <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="connect-card reveal">
          <div className="connect-logo">
            <img src="/assets/aashritha-logo.png" alt="Aashritha Charitable Trust logo" width={48} height={48} />
          </div>
          <p className="connect-label">Aashritha Charitable Trust</p>
          <h3>Making charitable giving a part of everyone’s life.</h3>
          <div className="contact-lines">
            <a href="tel:+919496151579">
              <span>Call</span>
              <strong>+91 94961 51579</strong>
              <i aria-hidden="true">↗</i>
            </a>
            <a href="tel:+919961811148">
              <span>Phone</span>
              <strong>+91 99618 11148</strong>
              <i aria-hidden="true">↗</i>
            </a>
            <a href="tel:+914952306230">
              <span>Landline</span>
              <strong>0495 2306230</strong>
              <i aria-hidden="true">↗</i>
            </a>
            <a href="mailto:aashrithahealth@gmail.com">
              <span>Email</span>
              <strong>aashrithahealth@gmail.com</strong>
              <i aria-hidden="true">↗</i>
            </a>
          </div>
          <p className="address">
            Vellariyil Garden Building, 2nd Floor
            <br />
            Palayam, Kozhikode 673002, Kerala
          </p>
        </div>
      </section>
    </main>
  );
}
