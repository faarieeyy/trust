import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" href="#top">
        <img src="/assets/aashritha-logo.png" alt="Aashritha Logo" width={52} height={52} />
        <span>
          <strong>Aashritha</strong>
          <small>Charitable Trust</small>
        </span>
      </Link>
      <div className="footer-detail">
        <span>Registration No. 189/17 · Kozhikode, Kerala</span>
        <span>Officially established in 2017 · Service began around 2009</span>
        <span>
          <Link href="/">Home</Link> · <Link href="/about">About</Link> · <Link href="/services">Services</Link> · <Link href="/contact">Contact</Link>
        </span>
      </div>
      <div className="footer-social">
        <a href="https://www.instagram.com/ashrithacharitable/" target="_blank" rel="noreferrer">
          Instagram ↗
        </a>
        <a href="https://www.facebook.com/share/1FQ4zLbxni/" target="_blank" rel="noreferrer">
          Facebook ↗
        </a>
        <a href="https://aashrithahealth.org" target="_blank" rel="noreferrer">
          Website ↗
        </a>
      </div>
      <a className="back-top" href="#top" aria-label="Back to top">
        ↑
      </a>
    </footer>
  );
}
