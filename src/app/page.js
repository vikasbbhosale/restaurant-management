import Link from 'next/link';
import Hero from '@/components/Hero/Hero';
import Categories from '@/components/Categories/Categories';
import FeaturedMenu from '@/components/FeaturedMenu/FeaturedMenu';
import styles from './page.module.css';

export const metadata = {
  title: 'Royal Restaurant – Fine Dining & More',
  description:
    'Order online, book a table, or enjoy our award-winning menu at Royal Restaurant.',
};

const features = [
  { icon: '👨‍🍳', title: 'Master Chefs',     desc: 'Our award-winning chefs bring decades of culinary expertise to every dish.' },
  { icon: '🌿', title: 'Fresh Ingredients', desc: 'We source only the finest local and seasonal ingredients every morning.'     },
  { icon: '⚡', title: 'Fast Delivery',      desc: 'Hot meals delivered to your table or doorstep in under 30 minutes.'         },
  { icon: '🏆', title: 'Award Winning',      desc: 'Recognised as the Best Restaurant in the city for 3 consecutive years.'    },
];

const testimonials = [
  {
    id: 1,
    text: '"Absolutely spectacular! Every bite was an explosion of flavours. The Margherita pizza is out of this world. Will be back every week!"',
    name: 'Priya Sharma', role: 'Food Blogger', avatar: '👩',
  },
  {
    id: 2,
    text: '"The ambiance, the service, and above all the food – everything was perfect. A truly premium dining experience that exceeded all expectations."',
    name: 'Rahul Verma', role: 'Regular Customer', avatar: '👨',
  },
  {
    id: 3,
    text: '"Booked a table for my anniversary and the team made it magical. The tiramisu was the best I have ever had. Thank you Royal Restaurant!"',
    name: 'Ananya Singh', role: 'Verified Diner', avatar: '👩‍🦱',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO — independent component ===== */}
      <Hero />

      {/* ===== CATEGORIES — independent component ===== */}
      <Categories />

      {/* ===== FEATURED MENU ===== */}
      <FeaturedMenu />

      {/* ===== FEATURES ===== */}
      <section className={`${styles.features} section`} aria-label="Why choose us">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span
              className={styles.sectionEyebrow}
              style={{ color: 'var(--color-primary-light)' }}
            >
              Why Choose Us
            </span>
            <h2 className={styles.sectionTitle} style={{ color: '#ffffff' }}>
              The Royal Difference
            </h2>
            <p
              className={styles.sectionDesc}
              style={{ color: 'rgba(255,255,255,.55)' }}
            >
              We go beyond food to deliver an experience worth remembering.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map(({ icon, title, desc }) => (
              <div key={title} className={styles.featureCard}>
                <div className={styles.featureIcon} aria-hidden="true">{icon}</div>
                <div className={styles.featureContent}>
                  <h3 className={styles.featureTitle}>{title}</h3>
                  <p className={styles.featureDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={`${styles.testimonials} section`} aria-label="Customer reviews">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>What They Say</span>
            <h2 className={styles.sectionTitle}>Loved by Our Guests</h2>
            <p className={styles.sectionDesc}>
              Don&apos;t take our word for it — hear what our valued guests have to say.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            {testimonials.map(({ id, text, name, role, avatar }) => (
              <article key={id} className={styles.testimonialCard}>
                <div className={styles.testimonialStars} aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} aria-hidden="true">⭐</span>
                  ))}
                </div>
                <p className={styles.testimonialText}>{text}</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar} aria-hidden="true">
                    {avatar}
                  </div>
                  <div>
                    <p className={styles.testimonialName}>{name}</p>
                    <p className={styles.testimonialRole}>{role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className={styles.ctaBanner} aria-label="Call to action">
        <div className="container">
          <div className={styles.ctaBannerContent}>
            <h2 className={styles.ctaBannerTitle}>Ready for an Unforgettable Meal?</h2>
            <p className={styles.ctaBannerDesc}>
              Reserve your table today or order online and enjoy restaurant-quality food
              wherever you are.
            </p>
            <div className={styles.ctaBannerBtns}>
              <Link href="/booking" className={styles.ctaBannerBtnPrimary}>
                📅 Book a Table
              </Link>
              <Link href="/menu" className={styles.ctaBannerBtnOutline}>
                🍽️ Order Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
