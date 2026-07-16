import Link from 'next/link';
import { menuItems } from '@/lib/menuData';
import styles from './FeaturedMenu.module.css';

const featuredItems = menuItems.filter((item) => item.popular).slice(0, 8);

export default function FeaturedMenu() {
  return (
    <section className={`${styles.section} section`} aria-label="Featured menu items">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>Most Loved</span>
          <h2 className={styles.sectionTitle}>Customer Favourites</h2>
          <p className={styles.sectionDesc}>
            Our most-ordered dishes, loved by thousands. Fresh, hot, and absolutely delicious.
          </p>
        </div>

        <div className={styles.scrollRow}>
          {featuredItems.map((item) => (
            <article key={item.id} className={styles.menuCard}>
              <div className={styles.menuCardImage}>
                <span aria-label={item.name}>{item.emoji}</span>
                {item.badge && <span className={styles.menuCardBadge}>{item.badge}</span>}
              </div>
              <div className={styles.menuCardBody}>
                <h3 className={styles.menuCardTitle}>{item.name}</h3>
                <p className={styles.menuCardDesc}>{item.description}</p>
                <div className={styles.menuCardFooter}>
                  <p className={styles.menuCardPrice}>
                    <sup className={styles.menuCardPriceSup}>₹</sup>
                    {item.price}
                  </p>
                  <div className={styles.menuCardRating}>
                    <span className={styles.starIcon} aria-hidden="true">⭐</span>
                    <span>{item.rating}</span>
                    <span>({item.reviews})</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link href="/menu" className={styles.viewMenuBtn}>
          View Full Menu →
        </Link>
      </div>
    </section>
  );
}
