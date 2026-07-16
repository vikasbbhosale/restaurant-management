import CartClient from './CartClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Cart',
  description: 'Review your order and proceed to checkout.',
};

export default function CartPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.pageHeaderContent}>
            <div className={styles.eyebrow}>🛒 Your Cart</div>
            <h1 className={styles.pageTitle}>Review Your Order</h1>
          </div>
        </div>
      </div>

      <CartClient />
    </>
  );
}
