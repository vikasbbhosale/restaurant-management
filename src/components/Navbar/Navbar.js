'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/',         label: 'Home',        emoji: '🏠' },
  { href: '/menu',     label: 'Menu',         emoji: '🍽️' },
  { href: '/cart',     label: 'Cart',         emoji: '🛒' },
  { href: '/booking',  label: 'Book a Table', emoji: '📅' },
  { href: '/tracking', label: 'Track Order',  emoji: '📍' },
  { href: '/admin',    label: 'Admin',        emoji: '⚙️' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* ── Close mobile menu on route change ── */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* ── Track scroll ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll(); // run once on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Lock body scroll while menu is open ── */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [menuOpen]);

  /* ── Close on Escape key ── */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  return (
    <>
      {/* ── Main bar ── */}
      <header
        className={`${styles.navbar}${scrolled ? ` ${styles.scrolled}` : ''}`}
        role="banner"
      >
        <div className={`container ${styles.inner}`}>

          {/* Logo */}
          <Link
            href="/"
            className={styles.logo}
            aria-label="Royal Restaurant — Home"
          >
            <div className={styles.logoIcon} aria-hidden="true">👑</div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>Royal Restaurant</span>
              <span className={styles.logoTagline}>Fine Dining &amp; More</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className={styles.nav} aria-label="Primary navigation">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink}${pathname === href ? ` ${styles.active}` : ''}`}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className={styles.actions}>
            {/* Desktop CTA — hidden on mobile */}
            <Link href="/booking" className={styles.ctaBtn} aria-label="Book a table">
              <span aria-hidden="true">📅</span> Book a Table
            </Link>

            {/* Hamburger toggle */}
            <button
              className={`${styles.hamburger}${menuOpen ? ` ${styles.open}` : ''}`}
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
            >
              <span className={styles.hamburgerBox} aria-hidden="true">
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen overlay ── */}
      <nav
        id="mobile-nav-menu"
        className={`${styles.mobileMenu}${menuOpen ? ` ${styles.open}` : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {/* Nav links */}
        <div className={styles.mobileNav}>
          {navLinks.map(({ href, label, emoji }) => (
            <Link
              key={href}
              href={href}
              className={`${styles.mobileNavLink}${pathname === href ? ` ${styles.active}` : ''}`}
              aria-current={pathname === href ? 'page' : undefined}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className={styles.mobileNavIcon} aria-hidden="true">{emoji}</span>
              <span className={styles.mobileNavLabel}>{label}</span>
              <span className={styles.mobileNavArrow} aria-hidden="true">›</span>
            </Link>
          ))}
        </div>

        <div className={styles.mobileDivider} aria-hidden="true" />

        {/* CTAs */}
        <div className={styles.mobileCtas}>
          <Link
            href="/booking"
            className={styles.mobilePrimaryBtn}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span aria-hidden="true">📅</span> Reserve Your Table
          </Link>
          <Link
            href="/menu"
            className={styles.mobileSecondaryBtn}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span aria-hidden="true">🍽️</span> View Full Menu
          </Link>
        </div>

        {/* Contact hint */}
        <p className={styles.mobileContact} aria-hidden="true">
          📞 +91 98765 43210 &nbsp;·&nbsp; Open 11 AM – 11 PM
        </p>
      </nav>
    </>
  );
}
