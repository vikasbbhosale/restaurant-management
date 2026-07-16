'use client';

import { useState } from 'react';
import styles from './page.module.css';

const tableLayout = [
  { id: 1, status: 'available' }, { id: 2, status: 'occupied' },
  { id: 3, status: 'available' }, { id: 4, status: 'reserved' },
  { id: 5, status: 'available' }, { id: 6, status: 'available' },
  { id: 7, status: 'occupied' },  { id: 8, status: 'available' },
  { id: 9, status: 'occupied' },  { id: 10, status: 'available' },
  { id: 11, status: 'reserved' }, { id: 12, status: 'available' },
  { id: 13, status: 'available' }, { id: 14, status: 'occupied' },
  { id: 15, status: 'available' }, { id: 16, status: 'reserved' },
  { id: 17, status: 'available' }, { id: 18, status: 'available' },
  { id: 19, status: 'occupied' },  { id: 20, status: 'available' },
];

const infoItems = [
  { icon: '🕐', label: 'Opening Hours', value: 'Mon – Sun: 11:00 AM – 11:00 PM' },
  { icon: '📍', label: 'Location',      value: '123 Royal Street, Food District, Mumbai' },
  { icon: '📞', label: 'Phone',         value: '+91 98765 43210' },
  { icon: '⏱️', label: 'Advance Notice',value: 'Please book at least 2 hours in advance' },
  { icon: '👥', label: 'Group Bookings',value: 'For 10+ guests, call us directly' },
];

const today = new Date().toISOString().split('T')[0];

export default function BookingClient() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())  errs.name  = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.date)         errs.date  = 'Date is required';
    if (!form.time)         errs.time  = 'Time is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className={styles.bookingSection}>
      <div className="container">
        <div className={styles.bookingGrid}>
          {/* Info column */}
          <div className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <h2 className={styles.infoCardTitle}>
                <span aria-hidden="true">ℹ️</span> Reservation Info
              </h2>
              <div className={styles.infoItems}>
                {infoItems.map(({ icon, label, value }) => (
                  <div key={label} className={styles.infoItem}>
                    <div className={styles.infoItemIcon} aria-hidden="true">{icon}</div>
                    <div className={styles.infoItemText}>
                      <p className={styles.infoItemLabel}>{label}</p>
                      <p className={styles.infoItemValue}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.tablesCard}>
              <h2 className={styles.tablesCardTitle}>Table Availability</h2>
              <div className={styles.tablesGrid} aria-label="Table availability map">
                {tableLayout.map(t => (
                  <div
                    key={t.id}
                    className={`${styles.tableCell} ${styles[t.status]}`}
                    title={`Table ${t.id} – ${t.status}`}
                    aria-label={`Table ${t.id} is ${t.status}`}
                  >
                    <span className={styles.tableCellIcon} aria-hidden="true">
                      {t.status === 'available' ? '🪑' : t.status === 'occupied' ? '👥' : '🔒'}
                    </span>
                    T{t.id}
                  </div>
                ))}
              </div>

              <div className={styles.tableLegend}>
                {[
                  { cls: 'available', label: 'Available (12)' },
                  { cls: 'occupied',  label: 'Occupied (5)' },
                  { cls: 'reserved',  label: 'Reserved (3)' },
                ].map(({ cls, label }) => (
                  <div key={cls} className={styles.legendItem}>
                    <span className={`${styles.legendDot} ${styles[cls]}`} aria-hidden="true" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className={styles.formPanel}>
            <div className={styles.formHeader}>
              <h2 className={styles.formHeaderTitle}>Reserve Your Table</h2>
              <p className={styles.formHeaderSubtitle}>Fill in the details and we&apos;ll confirm shortly</p>
            </div>

            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon} aria-hidden="true">✅</div>
                <h3 className={styles.successTitle}>Booking Confirmed!</h3>
                <p className={styles.successDesc}>
                  Thank you, <strong>{form.name}</strong>! Your table has been reserved.
                  We&apos;ll send a confirmation to <strong>{form.phone}</strong>.
                </p>

                <div className={styles.successDetails} aria-label="Booking details">
                  {[
                    { label: 'Date',   value: form.date },
                    { label: 'Time',   value: form.time },
                    { label: 'Guests', value: `${form.guests} ${form.guests === '1' ? 'person' : 'people'}` },
                    { label: 'Name',   value: form.name },
                  ].map(({ label, value }) => (
                    <div key={label} className={styles.successDetailRow}>
                      <span className={styles.successDetailLabel}>{label}:</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={styles.resetBtn}
                  onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'2',notes:'' }); }}
                >
                  📅 New Booking
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={`${styles.formLabel} ${styles.formLabelRequired}`} htmlFor="name">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className={styles.formInput}
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <p id="name-error" style={{ color: 'var(--color-danger)', fontSize: '12px', marginTop: '4px' }}>{errors.name}</p>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={styles.formInput}
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={`${styles.formLabel} ${styles.formLabelRequired}`} htmlFor="phone">
                      Mobile Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className={styles.formInput}
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => set('phone', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <p style={{ color: 'var(--color-danger)', fontSize: '12px', marginTop: '4px' }}>{errors.phone}</p>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={`${styles.formLabel} ${styles.formLabelRequired}`} htmlFor="guests">
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      className={styles.formSelect}
                      value={form.guests}
                      onChange={e => set('guests', e.target.value)}
                      aria-required="true"
                    >
                      {[1,2,3,4,5,6,7,8].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                      ))}
                      <option value="9+">9+ (call us)</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={`${styles.formLabel} ${styles.formLabelRequired}`} htmlFor="date">
                      Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      className={styles.formInput}
                      min={today}
                      value={form.date}
                      onChange={e => set('date', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.date}
                    />
                    {errors.date && <p style={{ color: 'var(--color-danger)', fontSize: '12px', marginTop: '4px' }}>{errors.date}</p>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={`${styles.formLabel} ${styles.formLabelRequired}`} htmlFor="time">
                      Preferred Time
                    </label>
                    <select
                      id="time"
                      className={styles.formSelect}
                      value={form.time}
                      onChange={e => set('time', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.time}
                    >
                      <option value="">Select time</option>
                      {['11:00 AM','11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM',
                        '2:00 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM',
                        '9:30 PM','10:00 PM'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.time && <p style={{ color: 'var(--color-danger)', fontSize: '12px', marginTop: '4px' }}>{errors.time}</p>}
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="notes">
                    Special Requests
                  </label>
                  <textarea
                    id="notes"
                    className={styles.formTextarea}
                    placeholder="Dietary requirements, special occasions, seating preferences…"
                    value={form.notes}
                    onChange={e => set('notes', e.target.value)}
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  ✅ Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
