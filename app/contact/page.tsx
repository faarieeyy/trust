import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Aashritha | Get in touch',
  description:
    'Contact Aashritha Charitable Trust in Kozhikode about programme support, medical equipment, volunteering or partnerships.',
};

export default function ContactPage() {
  return (
    <main>
      {/* Contact Hero */}
      <section className="contact-hero section-pad">
        <div className="contact-hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Get in touch · Kozhikode, Kerala
          </p>
          <h1>
            Good things
            <br />
            begin with a<br />
            <em>conversation.</em>
          </h1>
          <p>
            Contact Aashritha to ask about a programme, request information on medical equipment, volunteer or explore a partnership.
          </p>
          <div className="contact-hero-links">
            <a href="tel:+919496151579">
              Call the Trust <span aria-hidden="true">↗</span>
            </a>
            <a href="mailto:aashrithahealth@gmail.com">
              Write an email <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="contact-hero-visual">
          <img src="/assets/meal-service.webp" alt="A volunteer reaching out to share food" />
          <div className="contact-hero-stamp">
            <img src="/assets/aashritha-logo.png" alt="Aashritha Charitable Trust logo" width={48} height={48} />
          </div>
          <span className="contact-hero-caption">Making charitable giving a part of everyone’s life.</span>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main section-pad" id="inquiry">
        <div className="contact-details reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Reach the team
          </p>
          <h2>
            We’re here
            <br />
            to <em>listen.</em>
          </h2>
          <p className="contact-details-intro">
            For programme enquiries, medical equipment support, volunteering or collaborations, contact the Trust directly.
          </p>
          <div className="contact-methods">
            <a className="contact-method" href="tel:+919496151579">
              <span className="method-icon" aria-hidden="true">↗</span>
              <span>
                <small>Phone</small>
                <strong>+91 94961 51579</strong>
              </span>
            </a>
            <a className="contact-method" href="tel:+919961811148">
              <span className="method-icon" aria-hidden="true">↗</span>
              <span>
                <small>Phone (Alt)</small>
                <strong>+91 99618 11148</strong>
              </span>
            </a>
            <a className="contact-method" href="tel:+914952306230">
              <span className="method-icon" aria-hidden="true">↗</span>
              <span>
                <small>Landline</small>
                <strong>0495 2306230</strong>
              </span>
            </a>
            <a className="contact-method" href="mailto:aashrithahealth@gmail.com">
              <span className="method-icon" aria-hidden="true">↗</span>
              <span>
                <small>Email</small>
                <strong>aashrithahealth@gmail.com</strong>
              </span>
            </a>
          </div>

          <div className="contact-address">
            <p className="address-label">Visit the Trust</p>
            <p>
              Vellariyil Garden Building, Second Floor
              <br />
              Palayam, Kozhikode 673002
              <br />
              Kerala, India
            </p>
          </div>

          <div className="contact-social">
            <a href="https://www.instagram.com/ashrithacharitable/" target="_blank" rel="noreferrer">
              Instagram <span>↗</span>
            </a>
            <a href="https://www.facebook.com/share/1FQ4zLbxni/" target="_blank" rel="noreferrer">
              Facebook <span>↗</span>
            </a>
            <a href="https://aashrithahealth.org" target="_blank" rel="noreferrer">
              Website <span>↗</span>
            </a>
          </div>
        </div>

        {/* Interactive React Contact Form */}
        <ContactForm />
      </section>

      {/* Equipment Prompt */}
      <section className="contact-prompt section-pad">
        <div className="contact-prompt-inner reveal">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot"></span> A note for beneficiaries
            </p>
            <h2>
              Need equipment
              <br />
              for a patient?
            </h2>
            <p>
              Contact the Trust directly to ask about currently available wheelchairs, air beds, oxygen concentrators or other equipment.
            </p>
          </div>
          <a className="button button-yellow" href="mailto:aashrithahealth@gmail.com?subject=Medical%20equipment%20support">
            Ask about equipment <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
