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
            <div>
              <span>Registered as a charitable trust</span>
              <div className="about-reg-chips">
                <span>80G</span>
                <span>12A</span>
                <span>FCRA</span>
                <span>NITI Aayog</span>
                <span>LEI</span>
                <span>PAN</span>
                <span>TAN</span>
              </div>
            </div>
            <strong>Reg. No. 189/2017</strong>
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
              <h3>Before there was a trust</h3>
              <p>
                Before there was a trust, there was Rani’s habit of stopping. Around 2009, Rani ran a business on SM Street in Kozhikode. On her way to work, she would notice handcart pullers and people sitting hungry near temples and churches.
              </p>
              <p>
                She would get off the bus to buy them food, offer water, or give what money she had. She also made time to talk with children and people living on the streets. Helping became part of her everyday life.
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
              <h3>A call from Palayam</h3>
              <p>
                One day, a flower-shop owner near Mariamman Kovil contacted Rani about an elderly woman named Swami. The woman was bedridden in Beach Hospital and needed constant care. Her son, who worked at the flower shop, had no one else to help him.
              </p>
              <p>
                Rani tried to find the woman a place in an existing care home, but several homes could not accept a bedridden resident who needed dedicated support. With a friend, Rani went to Yeshubhavan in Thamarassery. After the first refusal, she sought help from Social Justice Department officer Saramma Madam, whose letter helped secure the woman’s admission.
              </p>
              <p>
                That experience stayed with Rani. She began thinking about the many other elderly people who had nowhere to go.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/founder-with-mother.webp" alt="Rani with an elderly woman" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item reveal">
            <div className="timeline-date">
              <span>03</span>
              <b>PERSONAL SACRIFICE</b>
            </div>
            <div className="timeline-copy">
              <h3>A home built through personal sacrifice</h3>
              <p>
                Encouraged by Saramma Madam, Rani decided to start a home of her own. She sold her gold jewellery, rented a house, and welcomed around 10–15 elderly women, including people she had helped near local temples.
              </p>
              <p>
                Caring for the women was demanding, and the costs were difficult to meet. Rani had entered the work with little knowledge of how to raise funds or approach government support. She kept the home running with her savings and the money her husband sent from abroad.
              </p>
              <p>
                When the financial pressure became too great, she had to close it. With help from officers at the Medical College Police Station, the women were safely moved to other homes. The home closed, but Rani’s commitment to serving people did not.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/hero-care.webp" alt="Rani and elderly women together" loading="lazy" />
            </div>
          </article>

          <article className="timeline-item timeline-item-offset reveal">
            <div className="timeline-date">
              <span>04</span>
              <b>TALI TEMPLE · JAYANTHI</b>
            </div>
            <div className="timeline-copy">
              <h3>The meal that started a new chapter</h3>
              <p>
                After the home closed, Rani was carrying the sadness of having to stop that work. Then, on Sree Narayana Guru Jayanthi, Tali Temple contacted her about leftover food that could feed around 200 people. Some helpers were unsure where the food could be taken. Rani decided to bring it to people who were hungry.
              </p>
              <p>
                She stood near the temple, unsure how she would serve the food. A saffron-clad man approached, and she offered him a meal on a piece of banana leaf. Rani remembers praying that not one grain of the temple food would be wasted. Soon afterwards, people from around Palayam began arriving. Two NSS students joined her, helped get plates, and together they served the gathering.
              </p>
              <p>
                Rani saw that evening as a sign to begin again. The next day, she gathered rice, bought vegetables with money she had saved for her children’s school fees, cooked at home, and returned to the temple. She could afford to feed around 75 people that day.
              </p>
              <p>
                The daily meal service grew from there. There were days when Rani worried about how to fund the next meal, and times when people questioned her for continuing despite the financial strain. But she remembers seeing the waiting crowd on a day she had decided not to bring food. Their hope and hunger changed her mind. She resolved to continue serving meals.
              </p>
              <p>
                Today, Hearts and Hunger provides meals to around 70–100 people six days a week, excluding Sundays. The service began before the Trust’s official registration in 2017 and has continued for more than a decade.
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
                As the work continued, volunteers and donors from different communities offered their time and support. Formally registered in 2017, the Trust’s work has grown beyond food distribution to include medical equipment for patients, treatment assistance for children, and community health initiatives.
              </p>
              <p>
                Rani often describes Aashritha as a “trust stamped with the signature of God”—reflecting the moments when support arrives just as it is needed to help the next person.
              </p>
            </div>
            <div className="timeline-photo">
              <img src="/assets/equipment-support.webp" alt="Community members receiving mobility support" loading="lazy" />
            </div>
          </article>
        </div>

        <div className="about-quote section-pad reveal">
          <p>“A trust stamped with the signature of God.”</p>
          <span>Rani’s description of how support arrives when it is needed</span>
        </div>
      </section>

      {/* Mission */}
      <section className="mission-section section-pad" id="mission">
        <div className="mission-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Future plans · Still to build
          </p>
          <h2>
            Three needs.
            <br />
            <em>One commitment.</em>
          </h2>
          <p>
            To transform lives through sustainable humanitarian initiatives that address shelter, rehabilitation, and food security. These three spaces are planned initiatives not yet operating.
          </p>
        </div>

        <div className="mission-pillars">
          <article className="mission-pillar reveal">
            <span>01</span>
            <div>
              <p>SHELTER · A HOME STILL TO BUILD</p>
              <h3>
                Aashritha Ashrayalayam —
                <br />
                a permanent home for elderly mothers
              </h3>
              <p>
                Aashritha currently supports around five to eight elderly women who are staying in a hostel. The Trust’s next dream is to acquire property in its own name and establish a permanent home welcoming around 10–35 women into a safe, loving environment with accommodation, nutritious food, healthcare, emotional support, and the comfort of family.
              </p>
            </div>
            <i aria-hidden="true">⌂</i>
          </article>

          <article className="mission-pillar reveal">
            <span>02</span>
            <div>
              <p>REHABILITATION · PLANNED CENTRE</p>
              <h3>
                Physiotherapy and
                <br />
                rehabilitation centre
              </h3>
              <p>
                The Trust hopes to establish a physiotherapy and rehabilitation centre for children with cerebral palsy, disabilities, and other physical challenges. The goal is to make professional support free or highly subsidised for families who could not otherwise afford it.
              </p>
            </div>
            <i aria-hidden="true">↗</i>
          </article>

          <article className="mission-pillar reveal">
            <span>03</span>
            <div>
              <p>FOOD SECURITY · PLANNED SHELTER</p>
              <h3>
                A dedicated
                <br />
                food shelter
              </h3>
              <p>
                Aashritha also plans to create a dedicated food distribution shelter with suitable facilities for preparation, storage, hygiene, and serving. This would strengthen the ongoing meal programme and help ensure food is shared consistently in a safe and dignified setting.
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
          <p>From one meal to a wider circle of care, Aashritha continues because people choose to stand together. Every contribution helps keep support within reach and brings the Trust closer to a permanent home, accessible rehabilitation, and a dedicated place to serve meals. Help make charitable giving a part of everyone’s life.</p>
          <Link className="button button-blue" href="/contact">
            Connect with Aashritha <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
