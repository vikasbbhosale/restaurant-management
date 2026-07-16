'use client';

import { useState, useEffect, useCallback } from 'react';
import { adminOrders, adminStats } from '@/lib/menuData';
import styles from './page.module.css';

const sidebarLinks = [
  { icon: '📊', label: 'Overview',        id: 'overview',  badge: null },
  { icon: '📋', label: 'Orders',           id: 'orders',    badge: '6'  },
  { icon: '🍽️', label: 'Menu Management',  id: 'menu',      badge: null },
  { icon: '🪑', label: 'Table Manager',    id: 'tables',    badge: null },
  { icon: '👥', label: 'Customers',        id: 'customers', badge: null },
  { icon: '📈', label: 'Analytics',        id: 'analytics', badge: null },
  { icon: '💬', label: 'Reviews',          id: 'reviews',   badge: '3'  },
  { icon: '⚙️', label: 'Settings',         id: 'settings',  badge: null },
];

const statCards = [
  {
    icon: '📋', label: 'Orders Today',
    value: adminStats.ordersToday,
    change: '+12%', changeDir: 'up',
    color: 'var(--color-primary)',
    bg: 'var(--color-primary-bg)',
  },
  {
    icon: '💰', label: 'Revenue Today',
    value: `₹${adminStats.revenue.toLocaleString('en-IN')}`,
    change: '+8%', changeDir: 'up',
    color: '#10b981',
    bg: 'rgba(16,185,129,.1)',
  },
  {
    icon: '🪑', label: 'Available Tables',
    value: adminStats.availableTables,
    change: '-3', changeDir: 'down',
    color: '#3b82f6',
    bg: 'rgba(59,130,246,.1)',
  },
  {
    icon: '⭐', label: 'Avg Rating',
    value: adminStats.avgRating,
    change: '+0.1', changeDir: 'up',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,.1)',
  },
];

const tableLayout = [
  { id: 1,  status: 'available' }, { id: 2,  status: 'occupied'  },
  { id: 3,  status: 'available' }, { id: 4,  status: 'reserved'  },
  { id: 5,  status: 'available' }, { id: 6,  status: 'available' },
  { id: 7,  status: 'occupied'  }, { id: 8,  status: 'available' },
  { id: 9,  status: 'occupied'  }, { id: 10, status: 'available' },
  { id: 11, status: 'reserved'  }, { id: 12, status: 'available' },
  { id: 13, status: 'available' }, { id: 14, status: 'occupied'  },
  { id: 15, status: 'available' }, { id: 16, status: 'reserved'  },
];

const topItems = [
  { emoji: '🍕', name: 'Margherita Pizza',     orders: 24, revenue: 7176  },
  { emoji: '🍔', name: 'Cheese Burger',         orders: 19, revenue: 3781  },
  { emoji: '🍰', name: 'Tiramisu',              orders: 15, revenue: 3735  },
  { emoji: '🥭', name: 'Mango Smoothie',        orders: 14, revenue: 1806  },
  { emoji: '🍝', name: 'Spaghetti Carbonara',   orders: 12, revenue: 3948  },
];

const quickActions = [
  { icon: '➕', label: 'Add Menu Item'  },
  { icon: '📅', label: 'View Bookings' },
  { icon: '📤', label: 'Export Report' },
  { icon: '🔔', label: 'Notifications' },
];

export default function AdminClient() {
  const [activeLink,   setActiveLink]   = useState('overview');
  const [orders,       setOrders]       = useState(adminOrders);
  const [sidebarOpen,  setSidebarOpen]  = useState(false);

  /* Close sidebar on resize back to desktop */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const handler = (e) => { if (e.matches) setSidebarOpen(false); };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  /* Lock body scroll while sidebar is open on mobile */
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSidebarOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const toggleSidebar = useCallback(() => setSidebarOpen((v) => !v), []);

  const handleNavClick = (id) => {
    setActiveLink(id);
    setSidebarOpen(false); // auto-close on mobile after selection
  };

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className={styles.dashboardLayout}>

      {/* ── Mobile overlay backdrop ── */}
      {sidebarOpen && (
        <div
          className={`${styles.sidebarOverlay} ${styles.visible}`}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ══════════════ SIDEBAR ══════════════ */}
      <aside
        className={`${styles.sidebar}${sidebarOpen ? ` ${styles.open}` : ''}`}
        aria-label="Admin navigation"
        aria-hidden={!sidebarOpen ? undefined : undefined}
      >
        <div className={styles.sidebarBrand}>
          <p className={styles.sidebarBrandLabel}>Admin Portal</p>
          <p className={styles.sidebarBrandTitle}>Royal Restaurant</p>
        </div>

        <nav className={styles.sidebarNav}>
          <div className={styles.sidebarSection}>
            <p className={styles.sidebarSectionLabel}>Main</p>
            {sidebarLinks.slice(0, 5).map((link) => (
              <button
                key={link.id}
                className={`${styles.sidebarLink}${activeLink === link.id ? ` ${styles.active}` : ''}`}
                onClick={() => handleNavClick(link.id)}
                aria-current={activeLink === link.id ? 'page' : undefined}
              >
                <span className={styles.sidebarLinkIcon} aria-hidden="true">{link.icon}</span>
                {link.label}
                {link.badge && (
                  <span className={styles.sidebarBadge}>{link.badge}</span>
                )}
              </button>
            ))}
          </div>

          <div className={styles.sidebarSection}>
            <p className={styles.sidebarSectionLabel}>Reports</p>
            {sidebarLinks.slice(5).map((link) => (
              <button
                key={link.id}
                className={`${styles.sidebarLink}${activeLink === link.id ? ` ${styles.active}` : ''}`}
                onClick={() => handleNavClick(link.id)}
              >
                <span className={styles.sidebarLinkIcon} aria-hidden="true">{link.icon}</span>
                {link.label}
                {link.badge && (
                  <span className={styles.sidebarBadge}>{link.badge}</span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.adminProfile}>
            <div className={styles.adminAvatar} aria-hidden="true">👨‍💼</div>
            <div>
              <p className={styles.adminName}>Admin User</p>
              <p className={styles.adminRole}>Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <div className={styles.main}>

        {/* Header */}
        <div className={styles.mainHeader}>
          <div className={styles.mainHeaderLeft}>
            {/* Mobile sidebar toggle — only visible on small screens via CSS */}
            <button
              className={styles.sidebarToggle}
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
              aria-expanded={sidebarOpen}
              aria-controls="admin-sidebar"
            >
              {sidebarOpen ? '✕' : '☰'}
            </button>

            <div>
              <h1 className={styles.mainTitle}>Dashboard</h1>
              <p className={styles.mainSubtitle}>{today}</p>
            </div>
          </div>

          <div className={styles.mainHeaderRight}>
            <button className={styles.headerBtn} aria-label="Export report">📤 Export</button>
            <button className={styles.headerBtn} aria-label="Notifications">🔔</button>
            <button className={`${styles.headerBtn} ${styles.headerBtnPrimary}`}>
              + New Order
            </button>
          </div>
        </div>

        {/* Body */}
        <div className={styles.dashboardBody}>

          {/* ── KPI Stats ── */}
          <div className={styles.statsGrid}>
            {statCards.map(({ icon, label, value, change, changeDir, color, bg }) => (
              <article
                key={label}
                className={styles.statCard}
                style={{ '--stat-color': color, '--stat-bg': bg }}
              >
                <div className={styles.statCardHeader}>
                  <div className={styles.statIconBox} aria-hidden="true">{icon}</div>
                  <span className={`${styles.statChange} ${changeDir === 'up' ? styles.statChangeUp : styles.statChangeDown}`}>
                    {changeDir === 'up' ? '↑' : '↓'} {change}
                  </span>
                </div>
                <p className={styles.statValue}>{value}</p>
                <p className={styles.statLabel}>{label}</p>
              </article>
            ))}
          </div>

          {/* ── Middle row: orders + tables ── */}
          <div className={styles.middleRow}>

            {/* Recent orders */}
            <div className={styles.ordersCard}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Recent Orders</h2>
                <button className={styles.cardAction}>View all →</button>
              </div>
              {/* Horizontally scrollable on mobile */}
              <div className={styles.tableScroll}>
                <table className={styles.ordersTable}>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Item</th>
                      <th>Time</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className={styles.orderIdCell}>{order.id}</td>
                        <td>{order.item}</td>
                        <td>{order.time}</td>
                        <td className={styles.amountCell}>₹{order.amount}</td>
                        <td>
                          <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                            {order.status === 'Served'    && '✅ '}
                            {order.status === 'Preparing' && '👨‍🍳 '}
                            {order.status === 'Ready'     && '🍽️ '}
                            {order.status === 'Confirmed' && '📋 '}
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <select
                            value={order.status}
                            onChange={(e) => updateStatus(order.id, e.target.value)}
                            aria-label={`Change status for ${order.id}`}
                            style={{
                              fontSize: '12px',
                              padding: '4px 8px',
                              borderRadius: '6px',
                              border: '1.5px solid var(--color-border)',
                              background: 'var(--color-bg-soft)',
                              cursor: 'pointer',
                              outline: 'none',
                              minHeight: '32px',
                            }}
                          >
                            {['Confirmed', 'Preparing', 'Ready', 'Served'].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tables map */}
            <div className={styles.tablesPanel}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Table Status</h2>
                <button className={styles.cardAction}>Manage</button>
              </div>
              <div className={styles.tablesBody}>
                <div className={styles.tableMap} aria-label="Restaurant floor plan">
                  {tableLayout.map((t) => (
                    <div
                      key={t.id}
                      className={`${styles.tableCell} ${styles[t.status]}`}
                      title={`Table ${t.id} – ${t.status}`}
                      aria-label={`Table ${t.id}: ${t.status}`}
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
                    { cls: 'available', label: 'Available', count: 12 },
                    { cls: 'occupied',  label: 'Occupied',  count: 5  },
                    { cls: 'reserved',  label: 'Reserved',  count: 3  },
                  ].map(({ cls, label, count }) => (
                    <div key={cls} className={styles.legendRow}>
                      <div className={styles.legendLeft}>
                        <span className={`${styles.legendDot} ${styles[cls]}`} aria-hidden="true" />
                        {label}
                      </div>
                      <span className={styles.legendCount}>{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Bottom row: top items + quick actions ── */}
          <div className={styles.bottomRow}>

            {/* Top selling */}
            <div className={styles.ordersCard}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Top Selling Items</h2>
                <button className={styles.cardAction}>View all →</button>
              </div>
              <div className={styles.topItemsList}>
                {topItems.map((item, i) => (
                  <div key={item.name} className={styles.topItem}>
                    <span className={styles.topItemRank} aria-label={`Rank ${i + 1}`}>{i + 1}</span>
                    <span className={styles.topItemEmoji} aria-hidden="true">{item.emoji}</span>
                    <div className={styles.topItemInfo}>
                      <p className={styles.topItemName}>{item.name}</p>
                      <p className={styles.topItemOrders}>{item.orders} orders today</p>
                    </div>
                    <p className={styles.topItemRevenue}>₹{item.revenue.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className={styles.ordersCard}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Quick Actions</h2>
              </div>
              <div className={styles.quickActionsGrid}>
                {quickActions.map(({ icon, label }) => (
                  <button key={label} className={styles.quickAction}>
                    <span className={styles.quickActionIcon} aria-hidden="true">{icon}</span>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>{/* dashboardBody */}
      </div>{/* main */}
    </div>
  );
}
