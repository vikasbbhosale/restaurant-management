import TrackingClient from './TrackingClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Track Order',
  description: 'Track your Royal Restaurant order in real time.',
};

export default function TrackingPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.pageHeaderContent}>
            <div className={styles.eyebrow}>📍 Order Tracking</div>
            <h1 className={styles.pageTitle}>Track Your Order</h1>
            <p className={styles.pageDesc}>
              Real-time updates on every step of your order.
            </p>
          </div>
        </div>
      </div>

      <TrackingClient />
    </>
  );
}
