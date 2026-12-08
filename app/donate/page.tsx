import type { Metadata } from 'next';
import Link from 'next/link';
import DonatePortal from '@/components/DonatePortal';

export const metadata: Metadata = {
  title: 'Donate | Aashritha Charitable Trust',
  description:
    'Support Aashritha Charitable Trust online with 80G tax-exempt contributions for daily meals, medical equipment, child healthcare, and community welfare.',
};

export default function DonatePage() {
  return (
    <main>
      <section className="subpage-hero donate-hero section-pad">
        <div className="subpage-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot"></span> Online Donation · Tax-Exempt 80G
          </p>
          <h1>
            Your kindness
            <br />
            reaches <em>immediately.</em>
          </h1>
          <p>
            Every contribution directly funds daily meals, free medical equipment, child surgical aid, and future care spaces. Beneficiary services are always provided free of charge.
          </p>
          <div className="about-hero-facts">
            <span>
              <b>80G &amp; 12A</b>
              <small>Income Tax Exemption</small>
            </span>
            <span>
              <b>FCRA</b>
              <small>Global Contributions</small>
            </span>
            <span>
              <b>Reg. 189/2017</b>
              <small>Charitable Trust</small>
            </span>
          </div>
        </div>

        <DonatePortal />
      </section>

      <section className="donate-trust-band section-pad">
        <div className="donate-trust-grid">
          <div className="donate-trust-card reveal">
            <span className="reg-tag">Statutory Compliance</span>
            <h3>Verified &amp; Accountable</h3>
            <p>
              Aashritha Charitable Trust holds active registrations under <strong>Reg. No. 189/2017</strong>, <strong>80G</strong>, <strong>12A</strong>, <strong>FCRA</strong>, <strong>NITI Aayog</strong>, <strong>MSME</strong>, <strong>LEI</strong>, <strong>PAN</strong>, and <strong>TAN</strong>.
            </p>
          </div>
          <div className="donate-trust-card reveal">
            <span className="reg-tag">Corporate Giving</span>
            <h3>CSR Partnerships</h3>
            <p>
              Companies looking to partner under CSR initiatives can submit a dedicated proposal through our CSR enquiry form.
            </p>
            <Link className="inline-action" href="/contact?tab=csr#inquiry">
              CSR Partnership Enquiry <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="donate-trust-card reveal">
            <span className="reg-tag">Direct Support</span>
            <h3>Need Bank / UPI Details?</h3>
            <p>
              Reach us directly on <strong>+91 94961 51579</strong> or <strong>+91 99618 11148</strong> for direct NEFT/RTGS or UPI assistance.
            </p>
            <a
              className="inline-action"
              href="https://wa.me/919496151579?text=Hello%20Aashritha%20Charitable%20Trust,%20I%20would%20like%20bank/UPI%20details%20for%20a%20donation."
              target="_blank"
              rel="noreferrer"
            >
              Message on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
