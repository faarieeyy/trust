import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Aashritha | A journey of care',
  description:
    'Meet the founder and explore the roadmap, journey, mission and vision of Aashritha Charitable Trust in Kozhikode, Kerala.',
};

const BLOB_PATH =
  'M 64 26 C 98 -2, 134 14, 150 50 C 166 86, 218 68, 250 100 C 282 132, 266 174, 240 198 C 216 220, 246 266, 210 276 C 176 286, 152 246, 120 240 C 82 234, 42 252, 20 220 C -2 188, 26 154, 20 116 C 14 78, 30 54, 64 26 Z';

function RoadmapBlobPhoto({
  id,
  src,
  alt,
  variant = 0,
}: {
  id: string;
  src: string;
  alt: string;
  variant?: number;
}) {
  return (
    <div className={`roadmap-orb-photo roadmap-blob-v${variant}`}>
      <svg className="roadmap-blob-svg" viewBox="-12 -10 304 304" role="img" aria-label={alt}>
        <defs>
          <clipPath id={id}>
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <image
            href={src}
            x="-12"
            y="-10"
            width="304"
            height="304"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <path
          className="roadmap-blob-outline"
          d={BLOB_PATH}
          transform="translate(9, 4)"
          fill="none"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="about-roadmap-page">
      {/* Editorial Hero (Reference-inspired) */}
      <section className="about-editorial-hero section-pad">
        <div className="about-editorial-grid">
          <div className="about-editorial-copy">
            <p className="about-editorial-kicker">ABOUT AASHRITHA · KOZHIKODE, KERALA</p>
            <h1>
              Aashritha
              <br />
              <em>Charitable Trust</em>
            </h1>
            <p className="about-editorial-lead">
              A trust shaped by one decision — when Rani saw someone hungry or alone, she chose to stop.
            </p>
            <p className="about-editorial-body">
              Officially established in 2017 (Reg. No. 189/2017) with service rooted since 2009, we provide free meals, medical equipment, child surgical aid, elder shelter, and community care across Kerala.
            </p>
            <div className="about-editorial-dots" aria-label="Statutory registrations: 80G, 12A, FCRA, NITI Aayog, MSME, LEI, PAN, TAN">
              <span className="dot-gold" title="80G"></span>
              <span className="dot-gold" title="12A"></span>
              <span className="dot-gold" title="FCRA"></span>
              <span className="dot-cream" title="NITI Aayog"></span>
              <span className="dot-cream" title="MSME"></span>
              <span className="dot-cream" title="LEI"></span>
              <span className="dot-cream" title="PAN & TAN"></span>
              <small>80G · 12A · FCRA · NITI Aayog · MSME · LEI · PAN · TAN</small>
            </div>
            <div className="about-editorial-actions">
              <a className="about-editorial-pill" href="#journey">
                Explore the roadmap ↓
              </a>
            </div>
          </div>

          <div className="about-editorial-visual">
            <div className="about-editorial-stamp">
              <span>REG. NO. 189/2017</span>
              <small>SINCE 2009 · KERALA</small>
            </div>
            <div className="about-editorial-plate">
              <img src="/assets/hero-care.webp" alt="Founder Rani with elderly women supported by Aashritha" />
            </div>
            <div className="about-editorial-pebbles" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <div className="about-editorial-edge" aria-hidden="true">
          <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
            <path d="M0,38 L42,52 L88,30 L132,58 L184,42 L236,68 L286,44 L340,74 L392,50 L446,78 L502,54 L558,82 L614,56 L670,86 L728,58 L786,84 L842,54 L898,78 L954,48 L1012,74 L1068,42 L1124,68 L1182,36 L1240,62 L1298,32 L1356,56 L1404,34 L1440,46 L1440,110 L0,110 Z" />
          </svg>
        </div>
      </section>

      {/* Winding S-Curve Roadmap */}
      <section className="about-roadmap-flow section-pad" id="journey" aria-label="Aashritha Roadmap and Journey">
        {/* Background S-Curve Dashed Path (desktop) */}
        <svg
          className="roadmap-curve-svg"
          viewBox="0 0 1000 2200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="roadmap-curve-path"
            d="M 80 40 C 380 40, 620 220, 620 420 C 620 620, 220 680, 220 880 C 220 1080, 760 1120, 760 1320 C 760 1520, 240 1580, 240 1780 C 240 1980, 660 2020, 820 2160"
          />
        </svg>

        <div className="roadmap-nodes">
          {/* Node 01: Right-aligned About block + Left photo accent */}
          <article className="roadmap-node roadmap-node-right reveal">
            <div className="roadmap-accent-media">
              <RoadmapBlobPhoto
                id="roadmap-blob-1"
                src="/assets/meal-service.webp"
                alt="A volunteer sharing food on the street"
                variant={0}
              />
              <span className="roadmap-dot roadmap-dot-gold" aria-hidden="true"></span>
            </div>
            <div className="roadmap-card">
              <span className="roadmap-step-tag">01 · AROUND 2009</span>
              <h3>Before there was a trust</h3>
              <p>
                Before there was a trust, there was Rani’s habit of stopping. Running a small business on SM Street in Kozhikode, she would get off the bus to buy food and water for handcart pullers and people sitting hungry near temples and churches.
              </p>
              <p>
                Helping people living on the streets became part of her everyday life long before any formal organisation existed.
              </p>
            </div>
          </article>

          {/* Node 02: Left-aligned Goals / Palayam */}
          <article className="roadmap-node roadmap-node-left reveal">
            <div className="roadmap-card">
              <span className="roadmap-step-tag">02 · A CALL FROM PALAYAM</span>
              <h3>A home built through personal sacrifice</h3>
              <p>
                After helping a bedridden elderly woman named Swami gain care home admission with support from Social Justice officer Saramma Madam, Rani sold her gold jewellery, rented a house, and sheltered 10–15 elderly mothers.
              </p>
              <p>
                Though financial strain eventually forced that first home to close—with Kerala Police safely relocating the mothers—Rani’s resolve to care for the vulnerable never wavered.
              </p>
            </div>
            <div className="roadmap-accent-media">
              <span className="roadmap-dot roadmap-dot-blue" aria-hidden="true"></span>
              <RoadmapBlobPhoto
                id="roadmap-blob-2"
                src="/assets/founder-with-mother.webp"
                alt="Rani with an elderly mother"
                variant={1}
              />
            </div>
          </article>

          {/* Node 03: Right-aligned Tali Temple */}
          <article className="roadmap-node roadmap-node-right reveal">
            <div className="roadmap-accent-media">
              <RoadmapBlobPhoto
                id="roadmap-blob-3"
                src="/assets/food-preparation.webp"
                alt="Volunteers preparing daily meals"
                variant={2}
              />
              <span className="roadmap-dot roadmap-dot-gold" aria-hidden="true"></span>
            </div>
            <div className="roadmap-card">
              <span className="roadmap-step-tag">03 · TALI TEMPLE · JAYANTHI</span>
              <h3>The meal that started a new chapter</h3>
              <p>
                On Sree Narayana Guru Jayanthi, Tali Temple entrusted Rani with food for 200 people. Joined by two NSS students, she served every grain—and saw it as a sign to begin again.
              </p>
              <p>
                The next day she cooked rice and vegetables at home for 75 people. Today, <strong>Hearts &amp; Hunger</strong> reaches more than 100 people on active distribution days.
              </p>
            </div>
          </article>

          {/* Node 04: Left-aligned Goals & Objectives */}
          <article className="roadmap-node roadmap-node-left reveal">
            <div className="roadmap-card">
              <span className="roadmap-step-tag">04 · 2017 – TODAY</span>
              <h3>Goals &amp; Objectives</h3>
              <ul className="roadmap-bullets">
                <li>Provide free medical equipment across Kerala (<strong>Pulse of Life</strong>)</li>
                <li>Serve daily nutritious meals to street dwellers (<strong>Hearts &amp; Hunger</strong>)</li>
                <li>Fund critical surgeries for underprivileged children (<strong>Little Lives</strong>)</li>
                <li>Shelter &amp; care for abandoned elderly mothers (<strong>Aashrayalayam</strong>)</li>
              </ul>
            </div>
            <div className="roadmap-accent-media">
              <span className="roadmap-dot roadmap-dot-blue" aria-hidden="true"></span>
              <RoadmapBlobPhoto
                id="roadmap-blob-4"
                src="/assets/equipment-support.webp"
                alt="Medical equipment support across Kerala"
                variant={3}
              />
            </div>
          </article>

          {/* Node 05: Right-aligned Founder's Vision Quote */}
          <article className="roadmap-node roadmap-node-right reveal" id="vision">
            <div className="roadmap-accent-media">
              <div className="roadmap-quote-pill">
                <span>“A trust stamped with the signature of God.”</span>
                <small>— Rani, Founder</small>
              </div>
              <span className="roadmap-dot roadmap-dot-gold" aria-hidden="true"></span>
            </div>
            <div className="roadmap-card">
              <span className="roadmap-step-tag">05 · OUR VISION</span>
              <h3>A compassionate, inclusive society</h3>
              <blockquote className="roadmap-quote">
                “No mother should be left without shelter, no child denied rehabilitation because of poverty, and no one should go hungry.”
              </blockquote>
              <div className="roadmap-value-chips">
                <span>Compassion</span>
                <span>Transparency</span>
                <span>Accountability</span>
                <span>Community participation</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Future Roadmap Band (Wavy Sky Section) */}
      <section className="about-future-roadmap section-pad" id="mission">
        <div className="about-future-wave-top" aria-hidden="true">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0,40 C360,100 720,0 1080,60 C1260,88 1380,68 1440,38 L1440,0 L0,0 Z" />
          </svg>
        </div>

        <div className="about-future-head reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Future Roadmap · Still to build
          </p>
          <h2>
            Three spaces <em>we are building next.</em>
          </h2>
          <p>
            To transform lives through sustainable humanitarian initiatives addressing shelter, rehabilitation, and food security.
          </p>
        </div>

        <div className="mission-pillars">
          <article className="mission-pillar reveal">
            <span>01</span>
            <div>
              <p>SHELTER · 30-RESIDENT HOME VISION</p>
              <h3>
                Aashritha’s Aashrayalayam —
                <br />
                permanent home for elderly mothers
              </h3>
              <p>
                Aashritha currently supports elderly women referred through Kerala Police and the community. Our vision is to acquire land and build a fully equipped home for 30 elderly mothers with nutritious food, healthcare, yoga, exercise, and family warmth.
              </p>
            </div>
            <i aria-hidden="true">⌂</i>
          </article>

          <article className="mission-pillar reveal">
            <span>02</span>
            <div>
              <p>REHABILITATION · PROPOSED CENTRE</p>
              <h3>
                Integrated Physiotherapy &amp;
                <br />
                Mental Wellbeing Centre
              </h3>
              <p>
                Providing accessible, affordable, and wherever possible free physiotherapy, rehabilitation, and mental wellbeing care for children with cerebral palsy, persons with disabilities, and recovering patients.
              </p>
            </div>
            <i aria-hidden="true">↗</i>
          </article>

          <article className="mission-pillar reveal">
            <span>03</span>
            <div>
              <p>FOOD SECURITY · DEDICATED CENTRE</p>
              <h3>
                A dedicated
                <br />
                food distribution centre
              </h3>
              <p>
                Establishing proper facilities for hygienic food preparation, storage, and dignified meal service so Hearts and Hunger can reach even more people every single day.
              </p>
            </div>
            <i aria-hidden="true">✳</i>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta section-pad">
        <div className="page-cta-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> The work continues
          </p>
          <h2>
            Be part of
            <br />
            <em>what comes next.</em>
          </h2>
        </div>
        <div className="page-cta-action reveal">
          <p>From one meal to a wider circle of care, Aashritha continues because people choose to stand together. Every contribution helps keep support within reach and brings the Trust closer to a permanent home, accessible rehabilitation, and a dedicated place to serve meals.</p>
          <Link className="button button-blue" href="/contact">
            Connect with Aashritha <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
