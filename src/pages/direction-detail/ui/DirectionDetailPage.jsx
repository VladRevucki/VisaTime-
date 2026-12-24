import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiCreditCard,
  FiInfo,
  FiPhone,
  FiTag,
} from 'react-icons/fi';
import { allDestinations } from '../../../entities/destination/index.js';
import Form from '../../../features/lead-form/index.js';
import styles from './DirectionDetailPage.module.scss';
import europe from "/public/europe.jpg";
import uk from "/public/uk.jpg";
import usa from "/public/usa.jpg";

const categoryImages = {
  Шенген: europe,
  Великобритания: uk,
  США: usa,
};

function DirectionDetailPage() {
  const { slug } = useParams();
  const item = allDestinations.find((destination) => destination.slug === slug);

  if (!item) {
    return (
      <div className={styles.page}>
        <section className={styles.notFound} aria-labelledby="detail-404-title">
          <div className={styles.container}>
            <span className={styles.notFoundCode}>404</span>
            <h1 id="detail-404-title" className={styles.notFoundTitle}>
              Направление не найдено
            </h1>
            <p className={styles.notFoundText}>
              Страница «{slug}» не существует или была перемещена. Выберите направление
              из общего списка — там актуальные цены и сроки.
            </p>
            <div className={styles.notFoundActions}>
              <Link to="/directions" className={styles.primaryLink}>
                <FiArrowLeft aria-hidden="true" />
                Все направления
              </Link>
              <Link to="/" className={styles.ghostLink}>
                На главную
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const characteristics = [
    { label: 'Стоимость оформления', value: item.price, Icon: FiTag },
    { label: 'Срок оформления', value: item.processing, Icon: FiClock },
    { label: 'Срок действия визы', value: item.validity, Icon: FiCalendar },
    { label: 'Консульский сбор', value: item.consularFee, Icon: FiCreditCard },
  ];

  const similar = allDestinations.filter(
    (destination) =>
      destination.category === item.category && destination.slug !== item.slug,
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <Link to="/directions">Направления</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.country}</span>
        </nav>

        <div className={styles.layout}>
          <article className={styles.main}>
            <div className={styles.hero}>
              <span className={styles.category}>{item.category}</span>
              <h1 className={styles.title}>{item.country}</h1>
              <p className={styles.description}>{item.description}</p>
              <img
                src={categoryImages[item.category]}
                alt={`${item.country} — направление визы VisaTime`}
                className={styles.photo}
              />
            </div>

            <section className={styles.characteristics} aria-label="Характеристики визы">
              {characteristics.map(({ label, value, Icon }) => (
                <div className={styles.characteristic} key={label}>
                  <span className={styles.charIcon} aria-hidden="true">
                    <Icon />
                  </span>
                  <div className={styles.charContainer}>
                    <span className={styles.charLabel}>{label}</span>
                    <strong className={styles.charValue}>{value}</strong>
                  </div>
                </div>
              ))}
            </section>

            <section className={styles.block} aria-labelledby="terms-title">
              <h2 id="terms-title" className={styles.blockTitle}>
                Условия визы
              </h2>
              <ul className={styles.terms}>
                {item.terms.map((term) => (
                  <li key={term}>
                    <FiCheck aria-hidden="true" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.block} aria-labelledby="docs-title">
              <h2 id="docs-title" className={styles.blockTitle}>
                Необходимые документы
              </h2>
              <ul className={styles.docs}>
                {item.docs.map((doc) => (
                  <li key={doc}>
                    <span className={styles.check} aria-hidden="true">
                      <FiCheck />
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>
                <FiInfo aria-hidden="true" />
                <span>
                  Обратите внимание: список может дополняться в зависимости от вашей
                  визовой истории, цели поездки и требований консульства. Точный перечень
                  для вашего случая составим после бесплатной консультации.
                </span>
              </p>
            </section>

            {similar.length > 0 && (
              <section className={styles.block} aria-labelledby="similar-title">
                <h2 id="similar-title" className={styles.blockTitle}>
                  Другие направления: {item.category}
                </h2>
                <div className={styles.similar}>
                  {similar.map((destination) => (
                    <Link
                      key={destination.slug}
                      to={`/directions/${destination.slug}`}
                      className={styles.similarCard}
                    >
                      <span>
                        <strong>{destination.country}</strong>
                        <small>{destination.processing}</small>
                      </span>
                      <span className={styles.similarPrice}>{destination.price}</span>
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h2 className={styles.sidebarTitle}>Получить консультацию</h2>
              <p className={styles.sidebarText}>
                Оценим ваши шансы, назовём точную стоимость и сроки для визы «{item.country}».
              </p>
              <div className={styles.sidebarPrice}>
                <span>Стоимость оформления</span>
                <strong>{item.price}</strong>
              </div>
              <a href="#contact" className={styles.sidebarLink}>
                Перейти к форме заявки
                <FiArrowRight aria-hidden="true" />
              </a>
              <Form compact prefill={item.country} />
              <a className={styles.sidebarPhone} href="tel:+375291234567">
                <FiPhone aria-hidden="true" /> +375 (29) 123-45-67
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default DirectionDetailPage;
