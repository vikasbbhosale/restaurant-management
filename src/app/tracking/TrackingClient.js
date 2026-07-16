'use client';

import { useState } from 'react';
import styles from './page.module.css';

const MOCK_ORDER = {
  id: '#RR-2025-1003',
  items: [
    { id: 1, name: 'Margherita Pizza', qty: 2, price: 299, emoji: '🍕' },
    { id: 2, name: 'Cheese Burger',    qty: 1, price: 199, emoji: '🍔' },
    { id: 3, name: 'Mango Smoothie',   qty: 2, price: 129, emoji: '🥭' },
  ],
  currentStep: 2, // 0-indexed; 0=Confirmed, 1=Preparing, 2=Ready, 3=Served
  eta: 8,
  placedAt: '1:05 PM',
};

const STEPS = [
  { label: 'Order Confirmed', emoji: '✅', time: '1:05 PM' },
  { label: 'Preparing',       emoji: '👨‍🍳', time: '1:10 PM' },
  { label: 'Ready',           emoji: '🍽️', time: '~1:15 PM' },
  { label: 'Served',          emoji: '🎉', time: '—' },
];

export default function TrackingClient() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(MOCK_ORDER);
  const [step, setStep] = useState(MOCK_ORDER.currentStep);

  const handleSearch = (e) => {
    e.preventDefault();
    // Demo: always show the mock order
    setOrder(MOCK_ORDER);
    setStep(MOCK_ORDER.currentStep);
  };

  const subtotal  = order.items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery  = 49;
  const tax       = Math.round(subtotal * 0.05);
  const total     = subtotal + delivery + tax;

  return (
    <div className={styles.trackingSection}>
      <div className="container">
        {/* Search bar */}
        <div className={styles.searchBar}>
          <p className={styles.searchBarTitle}>Track your order by ID</p>
          <form className={styles.searchBarRow} onSubmit={handleSearch}>
            <input
              type="text"
              className={styles.searchBarInput}
              placeholder="e.g. #RR-2025-1003"
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
              aria-label="Order ID"
            />
            <button type="submit" className={styles.searchBarBtn}>Track</button>
          </form>
        </div>

        <div className={styles.trackingGrid}>
          {/* Main order panel */}
          <div className={styles.orderPanel}>
            {/* Status card */}
            <div className={styles.statusCard}>
              <div className={styles.statusCardHeader}>
                <div>
                  <p className={styles.orderIdLabel}>Order ID</p>
                  <p className={styles.orderId}>{order.id}</p>
                </div>
                <div className={styles.liveIndicator}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  Live
                </div>
              </div>

              <div className={styles.statusCardBody}>
                <div className={styles.stepper} role="list" aria-label="Order progress">
                  {STEPS.map((s, i) => {
                    const state = i < step ? 'done' : i === step ? 'active' : 'pending';
                    return (
                      <div
                        key={s.label}
                        className={`${styles.stepItem} ${styles[state]}`}
                        role="listitem"
                        aria-current={state === 'active' ? 'step' : undefined}
                      >
                        <div className={styles.stepConnector} aria-hidden="true" />
                        <div className={styles.stepCircle} aria-hidden="true">
                          {state === 'done' ? '✓' : s.emoji}
                        </div>
                        <p className={styles.stepLabel}>{s.label}</p>
                        <p className={styles.stepTime}>{s.time}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Simulate progress (demo) */}
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
              {STEPS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '20px',
                    border: '2px solid',
                    borderColor: step === i ? 'var(--color-primary)' : 'var(--color-border)',
                    background: step === i ? 'var(--color-primary)' : 'transparent',
                    color: step === i ? '#fff' : 'var(--color-text-muted)',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  aria-label={`Simulate: ${s.label}`}
                >
                  {s.emoji} {s.label}
                </button>
              ))}
            </div>

            {/* Order items */}
            <div className={styles.orderItemsCard}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardHeaderTitle}>Items in Your Order</h2>
              </div>

              {order.items.map(item => (
                <div key={item.id} className={styles.orderItem}>
                  <div className={styles.orderItemEmoji} aria-hidden="true">{item.emoji}</div>
                  <div className={styles.orderItemInfo}>
                    <p className={styles.orderItemName}>{item.name}</p>
                    <p className={styles.orderItemQty}>Qty: {item.qty}</p>
                  </div>
                  <p className={styles.orderItemPrice}>₹{item.price * item.qty}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Side panel */}
          <aside className={styles.sidePanel} aria-label="Order information">
            {/* ETA */}
            <div className={styles.etaCard}>
              <p className={styles.etaLabel}>Estimated Time</p>
              <p className={styles.etaTime}>
                {step === 3 ? '🎉' : `${MOCK_ORDER.eta - step * 2}`}
                {step < 3 && <span className={styles.etaUnit}> min</span>}
              </p>
              <p className={styles.etaNote}>
                {step === 3
                  ? 'Your order has been served!'
                  : `Current status: ${STEPS[step].label}`}
              </p>
            </div>

            {/* Summary */}
            <div className={styles.summaryCard}>
              <div className={styles.summaryCardHeader}>
                <h3 className={styles.summaryCardTitle}>Order Summary</h3>
              </div>
              <div className={styles.summaryCardBody}>
                {[
                  { label: 'Subtotal',    value: `₹${subtotal}` },
                  { label: 'Delivery',    value: `₹${delivery}` },
                  { label: 'Tax (5%)',    value: `₹${tax}` },
                ].map(({ label, value }) => (
                  <div key={label} className={styles.summaryRow}>
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                ))}

                <div className={styles.summaryRowTotal}>
                  <span className={styles.summaryTotalLabel}>Total</span>
                  <span className={styles.summaryTotalValue}>₹{total}</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className={styles.contactCard}>
              <p className={styles.contactCardTitle}>Need help with your order?</p>
              <div className={styles.contactBtns}>
                <a href="tel:+919876543210" className={styles.contactBtn}>
                  📞 Call Restaurant
                </a>
                <button className={styles.contactBtn}>
                  💬 Live Chat Support
                </button>
                <button className={styles.contactBtn}>
                  🔄 Request Cancellation
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
