import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer-wrap">
      <div className="footer-backdrop" aria-hidden="true">
        <img
          src="/assets/footer-community.webp"
          alt=""
          className="footer-backdrop-img"
          loading="lazy"
        />
        <div className="footer-backdrop-scrim"></div>
      </div>

      <div className="footer-main section-pad">
        <div className="footer-col footer-col-brand">
          <Link className="footer-brand" href="/">
            <img src="/assets/aashritha-logo.png" alt="Aashritha Charitable Trust Logo" width={48} height={48} />
            <span>
              <strong>Aashritha</strong>
              <small>Charitable Trust · Kozhikode</small>
            </span>
          </Link>
          <p className="footer-tagline">
            Making charitable giving a part of everyone’s life. Serving communities across Kerala with dignity since 2009.
          </p>
          <div className="footer-reg-box">
            <span className="footer-reg-no">Reg. No. 189/2017</span>
            <span className="footer-reg-list">80G · 12A · FCRA · NITI Aayog · MSME · LEI · PAN · TAN</span>
          </div>
        </div>

        <nav className="footer-col footer-col-links" aria-label="Footer navigation">
          <h4>Pages</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/donate">Donate Online</Link></li>
            <li><Link href="/contact">Contact &amp; Forms</Link></li>
            <li><Link href="/contact?tab=volunteer#inquiry">Volunteer</Link></li>
            <li><Link href="/contact?tab=csr#inquiry">CSR Partnership</Link></li>
          </ul>
        </nav>

        <div className="footer-col footer-col-contact">
          <h4>Connect</h4>
          <ul className="footer-contact-list">
            <li><a href="tel:+919496151579">+91 94961 51579</a></li>
            <li><a href="tel:+919961811148">+91 99618 11148</a></li>
            <li><a href="tel:+914952306230">0495 2306230</a></li>
            <li><a href="mailto:aashrithahealth@gmail.com">aashrithahealth@gmail.com</a></li>
            <li className="footer-address">Vellariyil Garden Building, 2nd Floor, Palayam, Kozhikode 673002</li>
          </ul>
          <div className="footer-social">
            <a href="https://wa.me/919496151579" target="_blank" rel="noreferrer">
              WhatsApp ↗
            </a>
            <a href="https://www.facebook.com/share/1FQ4zLbxni/" target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
            <a href="https://www.instagram.com/ashrithacharitable/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href="https://aashrithahealth.org" target="_blank" rel="noreferrer">
              Website ↗
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar section-pad">
        <span>© Aashritha Charitable Trust · Est. 2017 · Kozhikode, Kerala</span>
        <a className="back-top" href="#top" aria-label="Back to top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
