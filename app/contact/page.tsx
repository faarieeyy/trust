import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Aashritha | Enquiries, Volunteering & CSR',
  description:
    'Contact Aashritha Charitable Trust in Kozhikode for donor enquiries, volunteer registration, CSR partnerships, WhatsApp, and directions.',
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
            Reach Aashritha for donor enquiries, volunteer registration, CSR partnerships, or medical equipment support.
          </p>
          <div className="contact-hero-links">
            <a href="https://wa.me/919496151579" target="_blank" rel="noreferrer">
              WhatsApp us <span aria-hidden="true">↗</span>
            </a>
            <Link href="/donate">
              Donate online <span aria-hidden="true">↗</span>
            </Link>
            <a href="#inquiry">
              Enquiry forms <span aria-hidden="true">↓</span>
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
            For donor enquiries, volunteering, CSR collaborations, or equipment assistance, reach us directly by phone, WhatsApp, or email.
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
            <a className="contact-method" href="https://wa.me/919496151579" target="_blank" rel="noreferrer">
              <span className="method-icon method-icon-wa" aria-hidden="true">💬</span>
              <span>
                <small>WhatsApp</small>
                <strong>Chat with Aashritha (+91 94961 51579)</strong>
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
            <a href="https://wa.me/919496151579" target="_blank" rel="noreferrer">
              WhatsApp <span>↗</span>
            </a>
            <a href="https://www.facebook.com/share/1FQ4zLbxni/" target="_blank" rel="noreferrer">
              Facebook <span>↗</span>
            </a>
            <a href="https://www.instagram.com/ashrithacharitable/" target="_blank" rel="noreferrer">
              Instagram <span>↗</span>
            </a>
            <a href="https://aashrithahealth.org" target="_blank" rel="noreferrer">
              Website <span>↗</span>
            </a>
          </div>
        </div>

        {/* Interactive Multi-Tab Form: Donor Enquiry / Volunteer Registration / CSR Partnership */}
        <Suspense fallback={<div className="contact-form-panel">Loading form…</div>}>
          <ContactForm />
        </Suspense>
      </section>

      {/* Google Maps Location Section */}
      <section className="contact-map-section section-pad" aria-labelledby="map-title">
        <div className="contact-map-head reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Location · Palayam, Kozhikode
            </p>
            <h2 id="map-title">
              Find us in <em>Kozhikode.</em>
            </h2>
          </div>
          <a
            className="button button-blue"
            href="https://www.google.com/maps/search/?api=1&query=Vellariyil+Garden+Building+Palayam+Kozhikode+673002+Kerala"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-map-frame reveal">
          <iframe
            title="Aashritha Charitable Trust location on Google Maps"
            src="https://maps.google.com/maps?q=Palayam,+Kozhikode,+Kerala+673002&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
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
