'use client';

import { useState, useMemo } from 'react';
import { categories, menuItems } from '@/lib/menuData';
import styles from './page.module.css';

export default function MenuClient() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== 'all') {
      items = items.filter(i => i.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, search]);

  return (
    <>
      {/* Controls */}
      <div className={styles.controls}>
        <div className="container">
          <div className={styles.controlsInner}>
            {/* Search */}
            <div className={styles.searchWrapper}>
              <span className={styles.searchIcon} aria-hidden="true">🔍</span>
              <input
                type="search"
                placeholder="Search dishes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={styles.searchInput}
                aria-label="Search menu items"
              />
            </div>

            {/* Category filters */}
            <div className={styles.categories} role="group" aria-label="Filter by category">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`${styles.catBtn}${activeCategory === cat.id ? ` ${styles.active}` : ''}`}
                  aria-pressed={activeCategory === cat.id}
                >
                  <span aria-hidden="true">{cat.emoji}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className={styles.menuSection}>
        <div className="container">
          <p className={styles.resultsInfo}>
            Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'item' : 'items'}
            {activeCategory !== 'all' && ` in ${categories.find(c => c.id === activeCategory)?.label}`}
            {search && ` matching "${search}"`}
          </p>

          <div className={styles.grid}>
            {filtered.length > 0 ? filtered.map(item => (
              <article key={item.id} className={styles.card}>
                <div className={styles.cardImage}>
                  <span aria-label={item.name}>{item.emoji}</span>
                  {item.badge && (
                    <span className={styles.cardBadge}>{item.badge}</span>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <p className={styles.cardCategory}>{item.category}</p>
                  <h2 className={styles.cardTitle}>{item.name}</h2>
                  <p className={styles.cardDesc}>{item.description}</p>

                  <div className={styles.cardFooter}>
                    <p className={styles.cardPrice}>
                      <sup className={styles.cardPriceSup}>₹</sup>{item.price}
                    </p>
                    <div className={styles.cardMeta}>
                      <div className={styles.cardRating}>
                        <span aria-hidden="true">⭐</span>
                        <span>{item.rating}</span>
                      </div>
                      <button
                        className={styles.addBtn}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )) : (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon} aria-hidden="true">🔍</div>
                <h3 className={styles.emptyTitle}>No items found</h3>
                <p className={styles.emptyDesc}>
                  Try a different search term or category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
