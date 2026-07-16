import BookingClient from './BookingClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Book a Table',
  description: 'Reserve your table at Royal Restaurant. Easy online booking.',
};

export default function BookingPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.pageHeaderContent}>
            <div className={styles.eyebrow}>📅 Table Booking</div>
            <h1 className={styles.pageTitle}>Reserve Your Perfect Table</h1>
            <p className={styles.pageDesc}>
              Book in seconds, dine in comfort — your table awaits.
            </p>
          </div>
        </div>
      </div>

      <BookingClient />
    </>
  );
}
