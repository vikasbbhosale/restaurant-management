import MenuClient from './MenuClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Menu',
  description: 'Browse our full menu of pizzas, burgers, pasta, drinks, and desserts.',
};

export default function MenuPage() {
  return (
    <>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.pageHeaderContent}>
            <div className={styles.eyebrow}>🍽️ Our Menu</div>
            <h1 className={styles.pageTitle}>Explore Every Flavour</h1>
            <p className={styles.pageDesc}>
              From wood-fired pizzas to silky desserts — discover{' '}
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              something you&apos;ll love in every category.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive menu (Client Component) */}
      <MenuClient />
    </>
  );
}
