'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header" id="top">
      <Link href="/" className="brand" aria-label="Aashritha Charitable Trust home" onClick={closeMenu}>
        <img src="/assets/aashritha-logo.png" alt="Aashritha Logo" width={36} height={36} />
        <span className="brand-copy">
          <strong>Aashritha</strong>
        </span>
      </Link>

      <span className="nav-divider" aria-hidden="true"></span>

      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
      </button>

      <nav className={`main-nav ${isOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <Link
          href="/"
          className={pathname === '/' ? 'is-current' : ''}
          aria-current={pathname === '/' ? 'page' : undefined}
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link
          href="/about"
          className={pathname === '/about' ? 'is-current' : ''}
          aria-current={pathname === '/about' ? 'page' : undefined}
          onClick={closeMenu}
        >
          About
        </Link>
        <Link
          href="/services"
          className={pathname === '/services' ? 'is-current' : ''}
          aria-current={pathname === '/services' ? 'page' : undefined}
          onClick={closeMenu}
        >
          Services
        </Link>
        <Link
          href="/gallery"
          className={pathname === '/gallery' ? 'is-current' : ''}
          aria-current={pathname === '/gallery' ? 'page' : undefined}
          onClick={closeMenu}
        >
          Gallery
        </Link>
        <Link
          href="/contact"
          className={pathname === '/contact' ? 'is-current' : ''}
          aria-current={pathname === '/contact' ? 'page' : undefined}
          onClick={closeMenu}
        >
          Contact
        </Link>
        <Link
          href="/donate"
          className={`nav-cta ${pathname === '/donate' ? 'is-current' : ''}`}
          aria-current={pathname === '/donate' ? 'page' : undefined}
          onClick={closeMenu}
        >
          Donate Now
        </Link>
      </nav>
    </header>
  );
}
