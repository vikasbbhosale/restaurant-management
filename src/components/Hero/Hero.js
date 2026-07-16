import Link from 'next/link';
import { restaurantStats } from '@/lib/menuData';
import styles from './Hero.module.css';

const stats = [
  { num: `${restaurantStats.rating}★`, label: 'Rating'       },
  { num: restaurantStats.reviewCount,  label: 'Reviews'      },
  { num: `${restaurantStats.dishCount}+`, label: 'Dishes'    },
  { num: `${restaurantStats.yearsOpen}+`, label: 'Years Open' },
];

/* ---------- Inline SVG QR code (pure CSS-drawn pattern) ----------
   Real apps would use a library like `qrcode.react` or a real QR
   image. This SVG encodes a realistic QR pattern that clearly
   communicates "scan to book" without an external dependency.
------------------------------------------------------------------ */
function QRCode() {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.qrSvg}
      aria-label="QR code to book a table"
      role="img"
    >
      {/* White background */}
      <rect width="200" height="200" fill="#ffffff" rx="4" />

      {/* ── Top-left finder pattern ── */}
      <rect x="14" y="14" width="49" height="49" rx="4" fill="#0f172a"/>
      <rect x="21" y="21" width="35" height="35" rx="2" fill="#ffffff"/>
      <rect x="28" y="28" width="21" height="21" rx="1" fill="#0f172a"/>

      {/* ── Top-right finder pattern ── */}
      <rect x="137" y="14" width="49" height="49" rx="4" fill="#0f172a"/>
      <rect x="144" y="21" width="35" height="35" rx="2" fill="#ffffff"/>
      <rect x="151" y="28" width="21" height="21" rx="1" fill="#0f172a"/>

      {/* ── Bottom-left finder pattern ── */}
      <rect x="14" y="137" width="49" height="49" rx="4" fill="#0f172a"/>
      <rect x="21" y="144" width="35" height="35" rx="2" fill="#ffffff"/>
      <rect x="28" y="151" width="21" height="21" rx="1" fill="#0f172a"/>

      {/* ── Timing strips (horizontal + vertical) ── */}
      {[77,84,91,98,105,112].map((x, i) => (
        i % 2 === 0
          ? <rect key={`th-${x}`} x={x} y="77" width="7" height="7" fill="#0f172a"/>
          : null
      ))}
      {[77,84,91,98,105,112].map((y, i) => (
        i % 2 === 0
          ? <rect key={`tv-${y}`} x="77" y={y} width="7" height="7" fill="#0f172a"/>
          : null
      ))}

      {/* ── Data modules (simulated realistic pattern) ── */}
      {/* Row 1 */}
      <rect x="77"  y="14"  width="7" height="7" fill="#0f172a"/>
      <rect x="91"  y="14"  width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="14"  width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="14"  width="7" height="7" fill="#0f172a"/>
      <rect x="84"  y="21"  width="7" height="7" fill="#0f172a"/>
      <rect x="112" y="21"  width="7" height="7" fill="#0f172a"/>
      <rect x="77"  y="28"  width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="28"  width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="28"  width="7" height="7" fill="#0f172a"/>
      <rect x="84"  y="35"  width="7" height="7" fill="#0f172a"/>
      <rect x="91"  y="35"  width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="35"  width="7" height="7" fill="#0f172a"/>
      <rect x="77"  y="42"  width="7" height="7" fill="#0f172a"/>
      <rect x="112" y="42"  width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="42"  width="7" height="7" fill="#0f172a"/>
      <rect x="84"  y="49"  width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="49"  width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="49"  width="7" height="7" fill="#0f172a"/>
      {/* Row 2 */}
      <rect x="14"  y="77"  width="7" height="7" fill="#0f172a"/>
      <rect x="28"  y="77"  width="7" height="7" fill="#0f172a"/>
      <rect x="42"  y="77"  width="7" height="7" fill="#0f172a"/>
      <rect x="56"  y="77"  width="7" height="7" fill="#0f172a"/>
      <rect x="21"  y="84"  width="7" height="7" fill="#0f172a"/>
      <rect x="49"  y="84"  width="7" height="7" fill="#0f172a"/>
      <rect x="63"  y="84"  width="7" height="7" fill="#0f172a"/>
      <rect x="14"  y="91"  width="7" height="7" fill="#0f172a"/>
      <rect x="35"  y="91"  width="7" height="7" fill="#0f172a"/>
      <rect x="56"  y="91"  width="7" height="7" fill="#0f172a"/>
      <rect x="28"  y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="42"  y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="63"  y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="14"  y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="21"  y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="49"  y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="35"  y="112" width="7" height="7" fill="#0f172a"/>
      <rect x="56"  y="112" width="7" height="7" fill="#0f172a"/>
      {/* Data block bottom-right */}
      <rect x="98"  y="98"  width="7" height="7" fill="#d97706"/>
      <rect x="112" y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="126" y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="140" y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="154" y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="168" y="98"  width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="140" y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="161" y="105" width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="112" width="7" height="7" fill="#0f172a"/>
      <rect x="126" y="112" width="7" height="7" fill="#0f172a"/>
      <rect x="147" y="112" width="7" height="7" fill="#0f172a"/>
      <rect x="168" y="112" width="7" height="7" fill="#0f172a"/>
      <rect x="112" y="119" width="7" height="7" fill="#0f172a"/>
      <rect x="133" y="119" width="7" height="7" fill="#0f172a"/>
      <rect x="154" y="119" width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="126" width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="126" width="7" height="7" fill="#0f172a"/>
      <rect x="140" y="126" width="7" height="7" fill="#0f172a"/>
      <rect x="161" y="126" width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="133" width="7" height="7" fill="#0f172a"/>
      <rect x="126" y="133" width="7" height="7" fill="#0f172a"/>
      <rect x="147" y="133" width="7" height="7" fill="#0f172a"/>
      <rect x="168" y="133" width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="140" width="7" height="7" fill="#0f172a"/>
      <rect x="112" y="140" width="7" height="7" fill="#0f172a"/>
      <rect x="133" y="140" width="7" height="7" fill="#0f172a"/>
      <rect x="154" y="140" width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="147" width="7" height="7" fill="#0f172a"/>
      <rect x="140" y="147" width="7" height="7" fill="#0f172a"/>
      <rect x="161" y="147" width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="154" width="7" height="7" fill="#0f172a"/>
      <rect x="126" y="154" width="7" height="7" fill="#0f172a"/>
      <rect x="147" y="154" width="7" height="7" fill="#0f172a"/>
      <rect x="168" y="154" width="7" height="7" fill="#0f172a"/>
      <rect x="105" y="161" width="7" height="7" fill="#0f172a"/>
      <rect x="119" y="161" width="7" height="7" fill="#0f172a"/>
      <rect x="140" y="161" width="7" height="7" fill="#0f172a"/>
      <rect x="98"  y="168" width="7" height="7" fill="#0f172a"/>
      <rect x="112" y="168" width="7" height="7" fill="#0f172a"/>
      <rect x="133" y="168" width="7" height="7" fill="#0f172a"/>
      <rect x="154" y="168" width="7" height="7" fill="#0f172a"/>

      {/* Centre logo mark — amber crown */}
      <rect x="86" y="86" width="28" height="28" rx="4" fill="#d97706"/>
      <text x="100" y="106" textAnchor="middle" fontSize="18" fill="#fff">👑</text>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero — Royal Restaurant">

      {/* ── Decorative background layer ── */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGradientBlob1} />
        <div className={styles.bgGradientBlob2} />
        <div className={styles.bgGradientBlob3} />
        <div className={styles.bgGrid} />
        <div className={styles.bgNoise} />
      </div>

      <div className={`container ${styles.inner}`}>

        {/* ════════ LEFT — content ════════ */}
        <div className={styles.content}>

          {/* Pill badge */}
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>⭐ {restaurantStats.rating} · {restaurantStats.reviewCount} happy guests</span>
          </div>

          {/* Headline */}
          <h1 className={styles.title}>
            Taste the&nbsp;
            <span className={styles.titleAccent}>Art of</span>
            <br />Fine&nbsp;Dining
          </h1>

          {/* Sub-text */}
          <p className={styles.desc}>
            Premium ingredients, master chefs, and unforgettable flavours —
            crafted for every occasion.
          </p>

          {/* CTAs */}
          <div className={styles.ctas}>
            <Link href="/menu" className={styles.btnPrimary}>
              🍽️ Explore Menu
            </Link>
            <Link href="/booking" className={styles.btnGhost}>
              📅 Book a Table
            </Link>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            {stats.map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ════════ RIGHT — QR card ════════ */}
        <div className={styles.visual} aria-label="Scan to book a table">

          {/* Floating ambient ring */}
          <div className={styles.ring} aria-hidden="true" />

          {/* QR card */}
          <div className={styles.qrCard}>
            <div className={styles.qrCardHeader}>
              <div className={styles.qrCardIcon} aria-hidden="true">👑</div>
              <div>
                <p className={styles.qrCardTitle}>Scan &amp; Book</p>
                <p className={styles.qrCardSub}>Reserve your table instantly</p>
              </div>
            </div>

            <div className={styles.qrWrapper}>
              <QRCode />
              <div className={styles.qrScanLine} aria-hidden="true" />
            </div>

            <p className={styles.qrHint}>
              Point your camera at the QR code
            </p>

            <Link href="/booking" className={styles.qrBtn}>
              or Book Online →
            </Link>
          </div>

          {/* Small floating info badges */}
          <div className={`${styles.floatBadge} ${styles.floatBadge1}`} aria-hidden="true">
            <span className={styles.floatBadgeIcon}>⚡</span>
            <div>
              <p className={styles.floatBadgeVal}>25 min</p>
              <p className={styles.floatBadgeKey}>Avg. wait</p>
            </div>
          </div>

          <div className={`${styles.floatBadge} ${styles.floatBadge2}`} aria-hidden="true">
            <span className={styles.floatBadgeIcon}>🪑</span>
            <div>
              <p className={styles.floatBadgeVal}>12 open</p>
              <p className={styles.floatBadgeKey}>Tables free</p>
            </div>
          </div>
        </div>

      </div>{/* /inner */}

      {/* Scroll nudge */}
      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollDot} />
      </div>

    </section>
  );
}
