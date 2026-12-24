import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiClock, FiMapPin } from 'react-icons/fi';
import { destinations, tabs } from '../../../entities/destination/index.js';
import styles from './Directions.module.scss';

function Directions() {
  const [active, setActive] = useState('schengen');

  return (
    <section className={styles.section} id="directions" aria-labelledby="directions-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Направления</span>
          <h2 id="directions-title" className={styles.title}>
            Выберите страну и тип визы
          </h2>
          <p className={styles.lead}>
            Цены указаны за оформление под ключ: анкета, проверка документов и запись на подачу.
            Консульский сбор оплачивается отдельно по тарифу страны.
          </p>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Категории виз">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active === tab.key}
              className={active === tab.key ? `${styles.tab} ${styles.tabActive}` : styles.tab}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
              <span className={styles.tabCount}>{destinations[tab.key].length}</span>
            </button>
          ))}
        </div>

        <div className={styles.grid} role="tabpanel" aria-label={tabs.find((t) => t.key === active)?.label}>
          {destinations[active].map((item) => (
            <article className={styles.card} key={item.slug}>
              <div className={styles.cardTop}>
                <span className={styles.category}>{item.category}</span>
                <span className={styles.pin} aria-hidden="true">
                  <FiMapPin />
                </span>
              </div>
              <h3 className={styles.country}>{item.country}</h3>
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
                Срок оформления: {item.processing}
              </p>
              <div className={styles.cardFooter}>
                <Link to={`/directions/${item.slug}`} className={styles.details}>
                  Подробнее
                </Link>
                <a href="#contact" className={styles.order}>
                  Оформить
                  <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.allWrap}>
          <Link to="/directions" className={styles.allLink}>
            Смотреть все направления и цены
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Directions;
