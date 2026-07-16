'use client';

import { useState } from 'react';
import Link from 'next/link';
import { menuItems } from '@/lib/menuData';
import styles from './page.module.css';

const DEFAULT_CART = [
  { id: 1, qty: 2 },
  { id: 4, qty: 1 },
  { id: 14, qty: 1 },
];

const suggested = menuItems.filter(i => [7, 10, 15, 5].includes(i.id));

const DELIVERY_FEE = 49;
const TAX_RATE    = 0.05;

export default function CartClient() {
  const [cart, setCart]   = useState(DEFAULT_CART);
  const [promo, setPromo] = useState('');

  const cartItems = cart.map(ci => {
    const item = menuItems.find(m => m.id === ci.id);
    return { ...item, qty: ci.qty };
  });

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax      = Math.round(subtotal * TAX_RATE);
  const total    = subtotal + DELIVERY_FEE + tax;

  const updateQty = (id, delta) => {
    setCart(prev => {
      const next = prev.map(ci =>
        ci.id === id ? { ...ci, qty: Math.max(0, ci.qty + delta) } : ci
      ).filter(ci => ci.qty > 0);
      return next;
    });
  };

  const removeItem = id => setCart(prev => prev.filter(ci => ci.id !== id));
  const clearCart  = () => setCart([]);

  const addSuggested = (id) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.id === id);
      if (existing) return prev.map(ci => ci.id === id ? { ...ci, qty: ci.qty + 1 } : ci);
      return [...prev, { id, qty: 1 }];
    });
  };

  if (cart.length === 0) {
    return (
      <section className={styles.cartSection}>
        <div className="container">
          <div className={styles.emptyCart}>
            <div className={styles.emptyCartIcon} aria-hidden="true">🛒</div>
            <h2 className={styles.emptyCartTitle}>Your cart is empty</h2>
            <p className={styles.emptyCartDesc}>
              Looks like you haven&apos;t added anything yet. Explore our menu and find something delicious!
            </p>
            <Link href="/menu" className={styles.emptyCartBtn}>
              🍽️ Browse Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className={styles.cartSection}>
        <div className="container">
          <div className={styles.cartGrid}>
            {/* Items */}
            <div className={styles.itemsPanel}>
              <div className={styles.itemsPanelHeader}>
                <h2 className={styles.itemsPanelTitle}>
                  Your Order ({cart.length} {cart.length === 1 ? 'item' : 'items'})
                </h2>
                <button className={styles.clearBtn} onClick={clearCart}>
                  Clear all
                </button>
              </div>

              {cartItems.map(item => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemEmoji} aria-hidden="true">
                    {item.emoji}
                  </div>

                  <div className={styles.itemInfo}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemCategory}>{item.category}</p>
                    <p className={styles.itemUnitPrice}>₹{item.price} each</p>
                  </div>

                  <div className={styles.itemControls}>
                    <p className={styles.itemTotalPrice}>
                      ₹{item.price * item.qty}
                    </p>

                    <div className={styles.qtyControls}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span className={styles.qtyNum} aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, +1)}
                        aria-label={`Add one more ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className={styles.summaryPanel} aria-label="Order summary">
              <div className={styles.summaryHeader}>
                <h2 className={styles.summaryTitle}>Order Summary</h2>
              </div>

              <div className={styles.summaryBody}>
                {[
                  { label: 'Subtotal',      value: `₹${subtotal}` },
                  { label: 'Delivery Fee',  value: `₹${DELIVERY_FEE}` },
                  { label: `Tax (${TAX_RATE * 100}%)`, value: `₹${tax}` },
                ].map(({ label, value }) => (
                  <div key={label} className={styles.summaryRow}>
                    <span className={styles.summaryRowLabel}>{label}</span>
                    <span className={styles.summaryRowValue}>{value}</span>
                  </div>
                ))}

                <div className={styles.summaryDivider} />

                <div className={styles.summaryTotal}>
                  <span className={styles.summaryTotalLabel}>Total</span>
                  <span className={styles.summaryTotalValue}>₹{total}</span>
                </div>

                {/* Promo code */}
                <div className={styles.promoRow}>
                  <input
                    type="text"
                    placeholder="Promo code"
                    value={promo}
                    onChange={e => setPromo(e.target.value)}
                    className={styles.promoInput}
                    aria-label="Enter promo code"
                  />
                  <button className={styles.promoBtn}>Apply</button>
                </div>

                <Link href="/tracking" className={styles.checkoutBtn}>
                  Proceed to Checkout →
                </Link>

                <p className={styles.secureBadge}>
                  🔒 Secure checkout · Free cancellation
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Suggested */}
      <section className={`${styles.suggestedSection} section-sm`}>
        <div className="container">
          <h2 className={styles.suggestedTitle}>You might also like</h2>
          <div className={styles.suggestedGrid}>
            {suggested.map(item => (
              <div key={item.id} className={styles.suggestedCard}>
                <span className={styles.suggestedEmoji} aria-hidden="true">{item.emoji}</span>
                <div className={styles.suggestedInfo}>
                  <p className={styles.suggestedName}>{item.name}</p>
                  <p className={styles.suggestedPrice}>₹{item.price}</p>
                </div>
                <button
                  className={styles.suggestedAddBtn}
                  onClick={() => addSuggested(item.id)}
                  aria-label={`Add ${item.name} to cart`}
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
