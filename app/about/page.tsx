import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Aashritha | A journey of care',
  description:
    'Meet the founder and learn about the journey, mission and vision of Aashritha Charitable Trust in Kozhikode, Kerala.',
};

export default function AboutPage() {
  return (
    <main>
      {/* Subpage Hero */}
      <section className="subpage-hero about-hero section-pad">
        <div className="subpage-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> About Aashritha
          </p>
          <h1>
            A trust shaped
            <br />
            by <em>one decision.</em>
          </h1>
          <p>
            When Rani saw someone hungry or alone, she chose to stop. That instinct grew into a community-led charitable trust serving people across Kerala.
          </p>
          <div className="about-hero-facts">
            <span>
              <b>2017</b>
              <small>Trust registered</small>
            </span>
            <span>
              <b>2009</b>
              <small>Service began around</small>
            </span>
            <span>
              <b>Kozhikode</b>
              <small>Kerala, India</small>
            </span>
          </div>
        </div>

        <div className="subpage-visual about-visual">
          <img src="/assets/hero-care.webp" alt="Founder Rani with elderly women" />
          <span className="subpage-image-note">
            <b>RANI</b> Founder · Aashritha Charitable Trust
          </span>
          <span className="subpage-side-label">A JOURNEY OF CARE</span>
        </div>
      </section>

      {/* Intro */}
      <section className="about-intro section-pad">
        <div className="about-intro-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Who we are
          </p>
          <h2>
            Service, with
            <br />
            <em>dignity at the centre.</em>
          </h2>
        </div>
        <div className="about-intro-body reveal">
          <p>
            Aashritha Charitable Trust is a non-profit charitable organisation based in Kozhikode, Kerala. Officially established in 2017, the Trust supports underprivileged families, senior citizens, children who need medical assistance, persons with disabilities, tribal communities and other vulnerable groups.
          </p>
          <p>
            Its work includes food distribution, healthcare assistance, medical equipment support, child healthcare aid and community welfare. Beneficiary services are provided free of charge and sustained through donations, volunteers and community participation.
          </p>
          <div className="registration-line">
            <span>Registered as a charitable trust</span>
            <strong>Reg. No. 189/17</strong>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="about-journey" id="journey">
        <div className="about-journey-heading section-pad reveal">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot"></span> Rani’s journey
            </p>
            <h2>
              From a small act
              <br />
              to a <em>shared purpose.</em>
            </h2>
          </div>
          <p>
            Every chapter began with a person who needed help. The work grew as Rani kept showing up.
          </p>
        </div>

        <div className="timeline section-pad">
          <article className="timeline-item reveal">
            <div className="timeline-date">
              <span>01</span>
              <b>AROUND 2009</b>
            </div>
            <div className="timeline-copy">
              <h3>Stopping to help</h3>
              <p>
                Rani ran a business on SM Street, but on her way to work she often stopped to give food, water or money to hungry people and those living on the street.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/meal-service.webp" alt="A volunteer sharing food with a person on the street" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item timeline-item-offset reveal">
            <div className="timeline-date">
              <span>02</span>
              <b>A CALL FROM PALAYAM</b>
            </div>
            <div className="timeline-copy">
              <h3>A mother needed care</h3>
              <p>
                When a bedridden elderly woman had nowhere to go, Rani worked with local shopkeepers and a Social Justice Department officer to help secure her a place at a care home.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/founder-with-mother.webp" alt="Rani with an elderly woman" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item reveal">
            <div className="timeline-date">
              <span>03</span>
              <b>THE FIRST HOME</b>
            </div>
            <div className="timeline-copy">
              <h3>Making a place for mothers</h3>
              <p>
                Rani sold her own gold, rented a house and welcomed 10–15 elderly women. When the home could no longer be sustained, she helped relocate the mothers safely to other homes.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/hero-care.webp" alt="Rani and elderly women together" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item timeline-item-offset reveal">
            <div className="timeline-date">
              <span>04</span>
              <b>TALI TEMPLE · ANNADANAM</b>
            </div>
            <div className="timeline-copy">
              <h3>A meal began a new chapter</h3>
              <p>
                After the home closed, food made available by Tali Temple brought Rani back to service. With two student volunteers, she served people waiting under the banyan tree. The next day, she cooked again.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/food-preparation.webp" alt="Aashritha volunteers preparing and sharing food" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item timeline-item-last reveal">
            <div className="timeline-date">
              <span>05</span>
              <b>2017 · TODAY</b>
            </div>
            <div className="timeline-copy">
              <h3>A wider circle of care</h3>
              <p>
                The food service continued. Volunteers and donors joined, and Aashritha Charitable Trust was formally registered in 2017. Today its work also includes medical equipment, child healthcare and community welfare.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/equipment-support.webp" alt="Community members receiving mobility support" loading="lazy" />
            </div>
          </article>
        </div>

        <div className="about-quote section-pad">
          <p>“A trust stamped with the signature of God.”</p>
          <span>Rani’s description of how support arrives when it is needed</span>
        </div>
      </section>

      {/* Mission */}
      <section className="mission-section section-pad" id="mission">
        <div className="mission-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Our mission
          </p>
          <h2>
            Three needs.
            <br />
            <em>One commitment.</em>
          </h2>
          <p>
            To transform lives through sustainable humanitarian initiatives that address shelter, rehabilitation and food security.
          </p>
        </div>

        <div className="mission-pillars">
          <article className="mission-pillar reveal">
            <span>01</span>
            <div>
              <p>SHELTER</p>
              <h3>
                Dignified care
                <br />
                for elderly mothers
              </h3>
              <p>
                Establish a dedicated home with safe accommodation, nutritious food, healthcare, emotional support and a loving, family-like environment.
              </p>
            </div>
            <i aria-hidden="true">⌂</i>
          </article>

          <article className="mission-pillar reveal">
            <span>02</span>
            <div>
              <p>REHABILITATION</p>
              <h3>
                Accessible therapy
                <br />
                for children
              </h3>
              <p>
                Build a physiotherapy and rehabilitation centre with free or highly subsidised support for children with cerebral palsy, disabilities and physical challenges.
              </p>
            </div>
            <i aria-hidden="true">↗</i>
          </article>

          <article className="mission-pillar reveal">
            <span>03</span>
            <div>
              <p>FOOD SECURITY</p>
              <h3>
                Nutritious meals,
                <br />
                served with dignity
              </h3>
              <p>
                Strengthen daily food distribution and establish a dedicated shelter for hygienic preparation, storage and meal service.
              </p>
            </div>
            <i aria-hidden="true">✳</i>
          </article>
        </div>
      </section>

      {/* Vision */}
      <section className="about-vision" id="vision">
        <div className="about-vision-inner section-pad reveal">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Our vision
          </p>
          <h2>
            A compassionate, inclusive society where no mother is left without shelter, no child is denied rehabilitation because of poverty, and no one goes hungry.
          </h2>
          <p>
            We believe essential care and basic human necessities should be accessible to everyone, regardless of financial or social circumstances.
          </p>
          <div className="vision-values">
            <span>Compassion</span>
            <span>Transparency</span>
            <span>Accountability</span>
            <span>Community participation</span>
          </div>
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
          <p>Help make food, healthcare, rehabilitation and dignified shelter easier to reach.</p>
          <Link className="button button-blue" href="/contact">
            Connect with Aashritha <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
