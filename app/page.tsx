import Link from 'next/link';
import JourneySection from '@/components/JourneySection';
import ImpactStats from '@/components/ImpactStats';
import OpeningHero from '@/components/OpeningHero';
import GalleryShowcase from '@/components/GalleryShowcase';
import { getExtraGalleryItems } from '@/lib/extraGallery';

export default function HomePage() {
  return (
    <main>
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
                y="0"
                width="1200"
                height="540"
                preserveAspectRatio="xMidYMin slice"
              />
            </g>
          </svg>
        </div>

        <div className="home-ref-hero-foot">
          <span>Serving with compassion since 2009 · Reg. No. 189/2017</span>
          <span>80G · 12A · FCRA · NITI Aayog · LEI · PAN · TAN</span>
        </div>
      </section>

      {/* 4x2 Checkerboard Programmes Grid (Reference-inspired) */}
      <section className="home-checker-section section-pad" id="work" aria-labelledby="work-title">
        <div className="home-checker-head">
          <h2 id="work-title">Our Programmes</h2>
          <p>
            At Aashritha Charitable Trust, everyone deserves access to basic necessities, healthcare, dignity and a better quality of life—free of charge.
          </p>
          <Link className="home-checker-btn" href="/services">
            Explore all <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-checker-grid">
          {/* 1: Stat Card */}
          <Link href="/services#pulse-of-life" className="checker-card checker-stat">
            <span className="checker-label">Pulse of Life</span>
            <p className="checker-desc">Free wheelchairs, hospital beds, airbeds, oxygen concentrators &amp; BiPAP across Kerala.</p>
            <div className="checker-metric">
              <strong>100s+</strong>
              <small>Equipments Delivered</small>
            </div>
          </Link>

          {/* 2: Photo Card */}
          <Link href="/services#pulse-of-life" className="checker-card checker-photo">
            <img src="/assets/equipment-support.webp" alt="Free medical equipment distribution across Kerala" loading="lazy" />
          </Link>

          {/* 3: Stat Card */}
          <Link href="/services#hearts-and-hunger" className="checker-card checker-stat">
            <span className="checker-label">Hearts &amp; Hunger</span>
            <p className="checker-desc">Freshly prepared daily meals for homeless people and street dwellers since 2017.</p>
            <div className="checker-metric">
              <strong>150+</strong>
              <small>Daily Meals Served</small>
            </div>
          </Link>

          {/* 4: Photo Card */}
          <Link href="/services#hearts-and-hunger" className="checker-card checker-photo">
            <img src="/assets/meal-service.webp" alt="Hearts and Hunger daily meal service" loading="lazy" />
          </Link>

          {/* 5: Photo Card */}
          <Link href="/services#aashrayalayam" className="checker-card checker-photo">
            <img src="/assets/gallery/banyan-tree-care.webp" alt="Aashritha supporting abandoned elderly mothers" loading="lazy" />
          </Link>

          {/* 6: Stat Card */}
          <Link href="/services#little-lives" className="checker-card checker-stat">
            <span className="checker-label">Little Lives</span>
            <p className="checker-desc">Critical medical and surgical assistance for underprivileged children in need.</p>
            <div className="checker-metric">
              <strong>₹20L+</strong>
              <small>Child Medical Aid</small>
            </div>
          </Link>

          {/* 7: Photo Card */}
          <Link href="/services#rehabilitation-support" className="checker-card checker-photo">
            <img src="/assets/gallery/walker-handover.webp" alt="Healthcare and rehabilitation support" loading="lazy" />
          </Link>

          {/* 8: Stat Card */}
          <Link href="/services#community-welfare" className="checker-card checker-stat">
            <span className="checker-label">Community Welfare</span>
            <p className="checker-desc">School kits, medical camps, rehabilitation &amp; support for vulnerable families.</p>
            <div className="checker-metric">
              <strong>14</strong>
              <small>Districts Reached</small>
            </div>
          </Link>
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

      {/* Impact Band */}
      <section className="impact-band" aria-label="Aashritha at a glance">
        <ImpactStats />
        <div className="impact-orb" aria-hidden="true"></div>
      </section>

      {/* Registrations & Legal Compliance */}
      <section className="registrations-section section-pad" id="registrations" aria-labelledby="registrations-title">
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
        </div>
      </section>

      {/* Work / Programmes Section */}
      <section className="work-section section-pad" id="work" aria-labelledby="work-title">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Our Services &amp; Programmes
            </p>
            <h2 id="work-title">
              Practical help.
              <br />
              <em>Human care.</em>
            </h2>
          </div>
          <p className="section-lede">
            At Aashritha Charitable Trust, we believe that everyone deserves access to basic necessities, healthcare, dignity and a better quality of life, regardless of their financial circumstances.
          </p>
        </div>

        <div className="program-grid">
          <article className="program-card program-equipment reveal" data-depth="0.04">
            <div className="program-image">
              <img src="/assets/equipment-support.webp" alt="Community members receiving free medical equipment" loading="lazy" />
              <span className="program-index">01 / HEALTH</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Medical equipment</p>
              <h3>
                Pulse
                <br />
                of Life
              </h3>
              <p>Free medical equipment distribution for financially disadvantaged patients across Kerala, including wheelchairs, air beds and oxygen concentrators.</p>
              <Link href="/services#pulse-of-life" className="program-foot">
                Across Kerala <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-meals reveal" data-depth="0.05">
            <div className="program-image">
              <img src="/assets/meal-service.webp" alt="Aashritha volunteers sharing daily meals with people in need" loading="lazy" />
              <span className="program-index">02 / SINCE 2017</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Food security</p>
              <h3>
                Hearts
                <br />
                and Hunger
              </h3>
              <p>Daily food distribution for homeless people, street dwellers and individuals experiencing hunger. This initiative has been operating since 2017.</p>
              <Link href="/services#hearts-and-hunger" className="program-foot">
                Meals served with dignity <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-little reveal" data-depth="0.04">
            <div className="little-art" aria-hidden="true">
              <span className="little-sun"></span>
              <span className="little-script">
                A little help
                <br />
                can change
                <br />
                a whole future.
              </span>
              <span className="little-spark">✳</span>
              <span className="little-number">
                10<span> &amp; under</span>
              </span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Child healthcare</p>
              <h3>Little Lives</h3>
              <p>
                Medical and surgical assistance for underprivileged children, particularly those requiring critical medical interventions.
              </p>
              <Link href="/services#little-lives" className="program-foot">
                Critical child medical aid <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-community reveal" data-depth="0.05">
            <div className="program-image">
              <img src="/assets/gallery/banyan-tree-care.webp" alt="Aashritha supporting elderly mothers with care and dignity" loading="lazy" />
              <span className="program-index">04 / ELDER CARE</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Shelter &amp; dignity</p>
              <h3>
                Aashritha’s
                <br />
                Aashrayalayam
              </h3>
              <p>Care, accommodation, food, clothing and essential support for destitute and abandoned elderly mothers.</p>
              <Link href="/services#aashrayalayam" className="program-foot">
                Care for elderly mothers <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-equipment reveal" data-depth="0.04">
            <div className="program-image">
              <img src="/assets/gallery/walker-handover.webp" alt="Rehabilitation and mobility assistance for patients and persons with disabilities" loading="lazy" />
              <span className="program-index">05 / REHAB</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Rehabilitation</p>
              <h3>
                Healthcare &amp;
                <br />
                Rehabilitation Support
              </h3>
              <p>Assistance for children with cerebral palsy, persons with disabilities and individuals requiring medical and rehabilitation support.</p>
              <Link href="/services#rehabilitation-support" className="program-foot">
                Dignified therapy &amp; care <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-community reveal" data-depth="0.05">
            <div className="program-image">
              <img src="/assets/gallery/elder-ration-kit.webp" alt="Distribution of essential kits and community welfare support" loading="lazy" />
              <span className="program-index">06 / COMMUNITY</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Outreach &amp; relief</p>
              <h3>
                Community Welfare
                <br />
                Initiatives
              </h3>
              <p>Educational assistance, essential kits, humanitarian relief and support for vulnerable families across Kerala.</p>
              <Link href="/services#community-welfare" className="program-foot">
                Care, closer to home <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        </div>

        <p className="work-note reveal">
          <span aria-hidden="true">✳</span> All beneficiary support services are free. Outreach also includes tribal communities, orphanages, old-age homes, persons with disabilities and underprivileged families.
        </p>
      </section>

      {/* Interactive Journey section */}
      <JourneySection />

      {/* Founder Quote */}
      <section className="founder-quote section-pad">
        <div className="quote-mark" aria-hidden="true">“</div>
        <blockquote className="reveal" data-text-depth="0.22">
          “No one should have to suffer without a meal.”
        </blockquote>
        <div className="quote-credit reveal">
          <span></span>
          <p>
            Rani, Founder
            <br />
            <small>Aashritha Charitable Trust</small>
          </p>
        </div>
        <div className="quote-aside">A promise that became a daily practice.</div>
      </section>

      {/* Field Gallery */}
      <GalleryShowcase mode="home" extraItems={getExtraGalleryItems()} />

      {/* Future Section */}
      <section className="future-section section-pad" id="future" aria-labelledby="future-title">
        <div className="future-header reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> The work ahead
            </p>
            <h2 id="future-title">
              A future where
              <br />
              <em>care has a home.</em>
            </h2>
          </div>
          <p className="section-lede">
            Aashritha is working towards permanent spaces for care—built with the community, for people who need them most.
          </p>
        </div>

        <div className="future-grid">
          <article className="future-card reveal">
            <span className="future-no">01</span>
            <div className="future-symbol symbol-home" aria-hidden="true">⌂</div>
            <p className="future-kicker">Shelter · Future plan</p>
            <h3>
              Aashritha
              <br />
              Ashrayalayam
            </h3>
            <p>A planned permanent home in the Trust’s name to welcome around 10–35 elderly mothers with safe housing, nutritious food, healthcare, emotional support, and family.</p>
            <Link href="/about#vision" className="future-arrow" aria-hidden="true">↗</Link>
          </article>

          <article className="future-card future-card-blue reveal">
            <span className="future-no">02</span>
            <div className="future-symbol symbol-rehab" aria-hidden="true">↗</div>
            <p className="future-kicker">Rehabilitation · Future plan</p>
            <h3>
              Physiotherapy
              <br />
              and rehabilitation
            </h3>
            <p>A planned physiotherapy and rehabilitation centre for children with cerebral palsy, disabilities, and physical challenges—free or highly subsidised for families in need.</p>
            <Link href="/about#vision" className="future-arrow" aria-hidden="true">↗</Link>
          </article>

          <article className="future-card future-card-yellow reveal">
            <span className="future-no">03</span>
            <div className="future-symbol symbol-food" aria-hidden="true">✳</div>
            <p className="future-kicker">Food security · Future plan</p>
            <h3>
              A place to
              <br />
              share a meal
            </h3>
            <p>A planned food distribution shelter with dedicated facilities for preparation, storage, hygiene, and serving—strengthening the ongoing meal programme.</p>
            <Link href="/about#vision" className="future-arrow" aria-hidden="true">↗</Link>
          </article>
        </div>

        <p className="future-footnote reveal">
          <span className="future-footnote-dot"></span> These are planned initiatives not yet operating. Aashritha currently supports around 5–8 elderly women who are staying in a hostel.
        </p>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="vision-inner section-pad reveal">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Our vision
          </p>
          <h2 className="vision-headline">
            <span className="vision-line">No mother without shelter.</span>
            <span className="vision-line">No child denied rehabilitation.</span>
            <span className="vision-line">
              <em>No one left hungry.</em>
            </span>
          </h2>
          <p>
            We envision a compassionate, inclusive society where essential care and basic human needs are accessible to everyone, regardless of income or circumstance.
          </p>
          <Link className="button button-yellow" href="/contact">
            Be part of the vision <span aria-hidden="true">↗</span>
          </Link>
          <div className="vision-shape vision-shape-one" aria-hidden="true"></div>
          <div className="vision-shape vision-shape-two" aria-hidden="true"></div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="connect-section section-pad" id="connect" aria-labelledby="connect-title">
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
