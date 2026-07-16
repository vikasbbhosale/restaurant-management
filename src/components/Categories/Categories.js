import Link from 'next/link';
import { categories } from '@/lib/menuData';
import styles from './Categories.module.css';

export default function Categories() {
  // Exclude the "All" catch-all from the visual grid
  const visible = categories.filter((c) => c.id !== 'all');

  return (
    <section className={styles.section} aria-label="Menu categories">
      <div className="container">

        {/* ── Header ── */}
        <div className={styles.header}>
          <p className={styles.eyebrow}>What We Serve</p>
          <h2 className={styles.title}>Explore Our Categories</h2>
          <p className={styles.desc}>
            From crispy pizzas to refreshing salads — discover a world of
            flavour in every category.
          </p>
        </div>

        {/* ── Grid ── */}
        <div className={styles.grid}>
          {visible.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.id}`}
              className={styles.card}
              aria-label={`Browse ${cat.label}`}
            >
              {/* Glow ring — animates on hover */}
              <span className={styles.ring} aria-hidden="true" />

              {/* Emoji icon */}
              <span className={styles.emoji} aria-hidden="true">
                {cat.emoji}
              </span>

              {/* Label */}
              <span className={styles.label}>{cat.label}</span>

              {/* Arrow — slides in on hover */}
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
