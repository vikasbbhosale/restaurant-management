import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>

          {/* ── Brand column ── */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Royal Restaurant — Home">
              <div className={styles.logoIcon} aria-hidden="true">👑</div>
              <span className={styles.logoName}>Royal Restaurant</span>
            </Link>

            <p className={styles.description}>
              Experience the finest flavours, crafted with passion. We bring together
              premium ingredients and culinary artistry to create unforgettable dining moments.
            </p>

            <div className={styles.hoursBadge}>
              <span className={styles.dot} aria-hidden="true" />
              Open Daily · 11 AM – 11 PM
            </div>

            <div className={styles.socialLinks}>
              {[
                { emoji: '📘', label: 'Facebook',  href: '#' },
                { emoji: '📸', label: 'Instagram', href: '#' },
                { emoji: '🐦', label: 'Twitter',   href: '#' },
                { emoji: '▶️', label: 'YouTube',   href: '#' },
              ].map(({ emoji, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className={styles.socialLink}
                  aria-label={label}
                  rel="noopener noreferrer"
                >
                  {emoji}
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>Quick Links</p>
            <ul className={styles.links}>
              {[
                { href: '/',         label: 'Home'            },
                { href: '/menu',     label: 'Our Menu'        },
                { href: '/booking',  label: 'Book a Table'    },
                { href: '/cart',     label: 'Cart'            },
                { href: '/tracking', label: 'Track Order'     },
                { href: '/admin',    label: 'Admin Dashboard' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Menu ── */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>Our Menu</p>
            <ul className={styles.links}>
              {['Pizza', 'Burgers', 'Pasta', 'Drinks', 'Desserts', "Chef's Specials"].map((item) => (
                <li key={item}>
                  <Link href="/menu" className={styles.link}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>Contact Us</p>
            <div className={styles.contactItems}>
              {[
                { icon: '📍', text: '123 Royal Street, Food District, Mumbai 400001' },
                { icon: '📞', text: '+91 98765 43210'                                },
                { icon: '📧', text: 'hello@royalrestaurant.in'                       },
                { icon: '🕐', text: 'Mon – Sun: 11:00 AM – 11:00 PM'                },
              ].map(({ icon, text }) => (
                <div key={icon} className={styles.contactItem}>
                  <span className={styles.contactIcon} aria-hidden="true">{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2025 <strong>Royal Restaurant</strong>. All rights reserved. Made with ❤️ in India.
          </p>
          <div className={styles.bottomLinks}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className={styles.bottomLink}>{item}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
