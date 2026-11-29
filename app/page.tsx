import Link from 'next/link';
import JourneySection from '@/components/JourneySection';

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero section-pad" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> A non-profit trust · Kozhikode, Kerala
          </p>
          <h1 id="hero-title">
            Care that
            <br />
            <em>reaches</em> people
            <br />
            where they are.
          </h1>
          <p className="hero-intro">
            Meals when there is hunger. The right equipment when illness changes a life. Support for children and families who need a helping hand.
          </p>
          <div className="hero-actions">
            <Link className="button button-blue" href="/services">
              Explore our work <span aria-hidden="true">↓</span>
            </Link>
            <Link className="text-link" href="/about#journey">
              Meet the story <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-line"></span>
            <span>
              Serving with compassion since 2009
              <br />
              <small>Officially registered in 2017 · Reg. No. 189/17</small>
            </span>
          </div>
        </div>

        <div className="hero-visual" data-depth="0.08">
          <div className="hero-image-wrap">
            <img
              src="/assets/hero-care.webp"
              alt="Rani with elderly women supported by Aashritha"
              fetchPriority="high"
            />
            <div className="image-caption">
              <span className="caption-mark">A</span>
              <span>
                Care is built
                <br />
                one relationship at a time.
              </span>
            </div>
          </div>
          <div className="orbit orbit-one" aria-hidden="true"></div>
          <div className="orbit orbit-two" aria-hidden="true"></div>
          <div className="floating-stamp">
            <span>
              Care
              <br />
              with
              <br />
              dignity
            </span>
            <b aria-hidden="true">✳</b>
          </div>
          <div className="hero-side-label">AASHRITHA · KOZHIKODE · KERALA</div>
        </div>

        <div className="hero-bottom">
          <span>Scroll to discover</span>
          <span className="scroll-cue" aria-hidden="true">↓</span>
          <span className="hero-bottom-right">Making charitable giving a part of everyone’s life</span>
        </div>
      </section>

      {/* Impact Band */}
      <section className="impact-band" aria-label="Aashritha at a glance">
        <div className="impact-inner">
          <div className="impact-heading">
            <span className="eyebrow eyebrow-light">Care in action</span>
            <h2>
              Small acts.
              <br />
              <em>Steady presence.</em>
            </h2>
          </div>
          <div className="impact-stat">
            <strong>70–100</strong>
            <span>
              people receive a meal
              <br />
              each service day
            </span>
          </div>
          <div className="impact-stat">
            <strong>Nearly ₹20L</strong>
            <span>
              in medical aid for children
              <br />
              over the past two years
            </span>
          </div>
          <div className="impact-stat">
            <strong>Across Kerala</strong>
            <span>
              medical equipment support,
              <br />
              now reaching Udupi too
            </span>
          </div>
        </div>
        <div className="impact-orb" aria-hidden="true"></div>
      </section>

      {/* Work / Programmes Section */}
      <section className="work-section section-pad" id="work" aria-labelledby="work-title">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> What we do today
            </p>
            <h2 id="work-title">
              Practical help.
              <br />
              <em>Human care.</em>
            </h2>
          </div>
          <p className="section-lede">
            Every initiative starts with a simple belief: essential care should be within reach, whatever a person can afford.
          </p>
        </div>

        <div className="program-grid">
          <article className="program-card program-meals reveal" data-depth="0.04">
            <div className="program-image">
              <img src="/assets/meal-service.webp" alt="Aashritha volunteers sharing food with community members" loading="lazy" />
              <span className="program-index">01 / DAILY</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Food security</p>
              <h3>
                Hearts
                <br />
                and Hunger
              </h3>
              <p>Nutritious food for around 70–100 people, six days a week. This daily service began before the Trust was formally registered.</p>
              <Link href="/services#hearts-and-hunger" className="program-foot">
                Meals served with dignity <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-equipment reveal" data-depth="0.05">
            <div className="program-image">
              <img src="/assets/equipment-support.webp" alt="Community members receiving mobility equipment" loading="lazy" />
              <span className="program-index">02 / HEALTH</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Medical equipment</p>
              <h3>
                Pulse
                <br />
                of Life
              </h3>
              <p>Free wheelchairs, air beds, oxygen concentrators and other essential equipment for patients and families who need them.</p>
              <Link href="/services#pulse-of-life" className="program-foot">
                Across Kerala · Udupi <span aria-hidden="true">↗</span>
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
                10<span> & under</span>
              </span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Child healthcare</p>
              <h3>Little Lives</h3>
              <p>
                Medical and surgical assistance for children under 10 from families facing financial hardship. The annual June–July programme has supported around 4–5 children each year.
              </p>
              <Link href="/services#little-lives" className="program-foot">
                Nearly ₹20 lakh over two years <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          <article className="program-card program-community reveal" data-depth="0.05">
            <div className="program-image">
              <img src="/assets/medical-camp.webp" alt="A community eye-testing camp in progress" loading="lazy" />
              <span className="program-index">04 / COMMUNITY</span>
            </div>
            <div className="program-copy">
              <p className="program-kicker">Health camps and outreach</p>
              <h3>
                Community
                <br />
                Welfare
              </h3>
              <p>Medical camps and local support that bring essential services closer to people. A recent eye-testing camp welcomed around 200 attendees.</p>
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
        <blockquote className="reveal">“No one should have to suffer without a meal.”</blockquote>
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
            <p>A dedicated, self-owned home where elderly mothers can live with safety, nutritious food, healthcare and the feeling of family.</p>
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
            <p>Free or highly subsidised therapy for children with cerebral palsy, disabilities and physical challenges, especially those from low-income families.</p>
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
            <p>A dedicated food shelter with facilities for hygienic preparation, storage and distribution—extending the daily meal service with dignity.</p>
            <Link href="/about#vision" className="future-arrow" aria-hidden="true">↗</Link>
          </article>
        </div>

        <p className="future-footnote reveal">
          <span className="future-footnote-dot"></span> These are planned initiatives. The Trust currently supports 5–8 elderly mothers who are staying in a hostel.
        </p>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="vision-inner section-pad reveal">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Our vision
          </p>
          <h2>
            No mother without shelter.
            <br />
            No child denied rehabilitation.
            <br />
            No one left hungry.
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
            Every meal, every piece of equipment and every step towards a permanent home is made possible through people who choose to help. Speak with us about supporting a programme or volunteering.
          </p>
          <Link className="button button-blue" href="/contact">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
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
