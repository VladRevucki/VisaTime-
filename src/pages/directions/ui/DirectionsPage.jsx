import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiClock, FiMapPin } from 'react-icons/fi';
import { allDestinations, destinations, tabs } from '../../../entities/destination/index.js';
import styles from './DirectionsPage.module.scss';

function DirectionsPage() {
  const [active, setActive] = useState('all');

  const pageTabs = [{ key: 'all', label: 'Все' }, ...tabs];
  const filtered =
    active === 'all' ? allDestinations : destinations[active];

  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="directions-page-title">
        <div className={styles.container}>
          <span className={styles.tag}>Направления</span>
          <h1 id="directions-page-title" className={styles.title}>
            Направления и цены виз
          </h1>
          <p className={styles.lead}>
            Выберите регион и направление, чтобы посмотреть стоимость, сроки оформления,
            консульский сбор и полный список документов.
          </p>

          <div className={styles.tabs} role="tablist" aria-label="Фильтр направлений">
            {pageTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active === tab.key}
                className={active === tab.key ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                onClick={() => setActive(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className={styles.count} aria-live="polite">
            Показано направлений: {filtered.length}
          </p>

          <div className={styles.grid}>
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/directions/${item.slug}`}
                className={styles.cardLink}
                aria-label={`${item.country} — подробнее о визе`}
              >
                <article className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.category}>{item.category}</span>
                    <FiMapPin className={styles.pin} aria-hidden="true" />
                  </div>
                  <h2 className={styles.country}>{item.country}</h2>
                  <p className={styles.description}>{item.description}</p>
                  <p className={styles.priceLabel}>Стоимость оформления</p>
                  <p className={styles.price}>{item.price}</p>
                  <ul className={styles.terms}>
                    {item.terms.map((term) => (
                      <li key={term}>
                        <FiCheck aria-hidden="true" />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.processing}>
                    <FiClock aria-hidden="true" />
                    {item.processing}
                  </p>
                  <span className={styles.details}>
                    Подробнее <FiArrowRight aria-hidden="true" />
                  </span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DirectionsPage;
