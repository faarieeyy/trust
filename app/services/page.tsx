import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services | Aashritha Charitable Trust',
  description:
    'Explore Aashritha Charitable Trust’s active food, medical equipment, child healthcare and community programmes.',
};

export default function ServicesPage() {
  return (
    <main>
      {/* Subpage Hero */}
      <section className="subpage-hero services-hero section-pad">
        <div className="subpage-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Programmes · Aashritha
          </p>
          <h1>
            Support shaped
            <br />
            around <em>real needs.</em>
          </h1>
          <p>
            Our work responds to the things people need now: a meal, essential medical equipment, help for a child’s treatment, or access to a local health camp.
          </p>
          <div className="subpage-actions">
            <a className="button button-blue" href="#active-programmes">
              Explore the programmes <span aria-hidden="true">↓</span>
            </a>
            <span className="subpage-meta">All beneficiary support is free</span>
          </div>
        </div>

        <div className="subpage-visual">
          <img src="/assets/equipment-support.webp" alt="Aashritha volunteers distributing mobility equipment" />
          <span className="subpage-image-note">
            <b>01</b> Care that reaches across Kerala
          </span>
          <span className="subpage-side-label">OUR WORK · KOZHIKODE</span>
        </div>
      </section>

      {/* Intro */}
      <section className="service-intro section-pad">
        <div className="service-intro-copy reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Current programmes
          </p>
          <h2>
            Each programme
            <br />
            answers a <em>need.</em>
          </h2>
        </div>
        <p className="service-intro-note reveal">
          Aashritha works with families, volunteers and donors to make practical help available without a fee to the people receiving it.
        </p>
      </section>

      {/* Service List */}
      <section className="service-list section-pad" id="active-programmes">
        {/* 01 Hearts & Hunger */}
        <article className="service-detail reveal" id="hearts-and-hunger">
          <div className="service-detail-image">
            <img src="/assets/meal-service.webp" alt="A volunteer handing food to a person in need" loading="lazy" />
            <span className="image-number">01</span>
          </div>
          <div className="service-detail-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Food security · Active
            </p>
            <h2>
              Hearts
              <br />
              and Hunger
            </h2>
            <p className="service-lead">A person facing hunger should be able to receive a meal with dignity.</p>
            <p>
              Around 70–100 people receive meals on each service day, Monday through Saturday. This work began before Aashritha was formally registered in 2017 and is rooted in a simple promise: a person facing hunger should be able to receive a meal with dignity.
            </p>
            <div className="service-fact">
              <strong>70–100</strong>
              <span>
                people served on each service day
                <br />
                Monday to Saturday
              </span>
            </div>
            <Link className="inline-action" href="/contact?topic=Food%20distribution#inquiry">
              Support the meal programme <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>

        {/* 02 Pulse of Life */}
        <article className="service-detail service-detail-reverse reveal" id="pulse-of-life">
          <div className="service-detail-image">
            <img src="/assets/wheelchair-support.webp" alt="Community members receiving mobility equipment" loading="lazy" />
            <span className="image-number">02</span>
          </div>
          <div className="service-detail-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Healthcare access · Active
            </p>
            <h2>
              Pulse
              <br />
              of Life
            </h2>
            <p className="service-lead">The right equipment can help a patient return to comfort and independence.</p>
            <p>
              Aashritha provides essential medical equipment free of charge to patients and families who need it. Support includes wheelchairs, air beds, oxygen concentrators, and other equipment, depending on need and availability. The Trust has reached all districts of Kerala and has recently extended equipment support to Udupi.
            </p>
            <div className="service-tags">
              <span>Wheelchairs</span>
              <span>Air beds</span>
              <span>Oxygen concentrators</span>
              <span>Other essential equipment</span>
            </div>
            <Link className="inline-action" href="/contact?topic=Medical%20equipment%20support#inquiry">
              Ask about equipment support <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>

        {/* 03 Little Lives */}
        <article className="service-detail reveal" id="little-lives">
          <div className="service-detail-image service-child-image">
            <div className="child-art">
              <span className="child-art-sun"></span>
              <span className="child-art-copy">
                Every child
                <br />
                deserves a<br />
                chance to grow.
              </span>
              <span className="child-art-caption">LITTLE LIVES · CHILD HEALTHCARE</span>
            </div>
            <span className="image-number">03</span>
          </div>
          <div className="service-detail-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Child healthcare · Active
            </p>
            <h2>Little Lives</h2>
            <p className="service-lead">Medical and surgical assistance for children under 10 from families facing financial hardship.</p>
            <p>
              Little Lives provides medical and surgical assistance for children under 10 from families facing financial hardship. The annual support programme is held around the Trust’s June–July anniversary. In recent years, around four or five children have received assistance each year, with close to ₹20 lakh provided over two years.
            </p>
            <div className="service-fact">
              <strong>Nearly ₹20 lakh</strong>
              <span>
                provided in child medical aid
                <br />
                over the past two years
              </span>
            </div>
            <Link className="inline-action" href="/contact?topic=Little%20Lives%20child%20healthcare#inquiry">
              Ask about Little Lives <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>

        {/* 04 Community Welfare */}
        <article className="service-detail service-detail-reverse reveal" id="community-welfare">
          <div className="service-detail-image">
            <img src="/assets/medical-camp.webp" alt="A community eye-testing camp taking place" loading="lazy" />
            <span className="image-number">04</span>
          </div>
          <div className="service-detail-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Community health · Active
            </p>
            <h2>
              Community
              <br />
              Welfare
            </h2>
            <p className="service-lead">Local outreach brings essential services closer to people’s everyday lives.</p>
            <p>
              Aashritha organises medical camps and other community initiatives. A recent eye-testing camp welcomed around 200 people. Its wider outreach includes underprivileged families, tribal communities, orphanages, old-age homes, and persons with disabilities.
            </p>
            <div className="service-fact">
              <strong>~200</strong>
              <span>
                attendees at a recent
                <br />
                eye-testing camp
              </span>
            </div>
            <Link className="inline-action" href="/contact?topic=Community%20welfare%20or%20health%20camps#inquiry">
              Partner on a community initiative <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>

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
          <p>These are planned initiatives still to be built, distinct from the Trust’s active programmes today. Aashritha currently supports around 5–8 elderly women who are staying in a hostel.</p>
        </div>
        <div className="service-future-list">
          <Link href="/about#mission" className="future-link-card reveal">
            <span>01</span>
            <strong>Aashritha Ashrayalayam</strong>
            <small>A home still to build — planned permanent shelter for 10–35 elderly mothers</small>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/about#mission" className="future-link-card reveal">
            <span>02</span>
            <strong>Physiotherapy and rehabilitation centre</strong>
            <small>Planned free or highly subsidised therapy for children with disabilities</small>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/about#mission" className="future-link-card reveal">
            <span>03</span>
            <strong>A dedicated food shelter</strong>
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
