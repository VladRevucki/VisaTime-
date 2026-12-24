import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import styles from './NotFoundPage.module.scss';

function NotFoundPage() {
  return (
    <section className={styles.section} aria-labelledby="not-found-title">
      <div className={styles.container}>
        <span className={styles.code}>404</span>
        <h1 id="not-found-title" className={styles.title}>
          Страница не найдена
        </h1>
        <p className={styles.text}>
          Кажется, этот маршрут ещё не проложен. Вернитесь на главную или выберите
          направление визы из каталога.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primary}>
            На главную
            <FiArrowRight aria-hidden="true" />
          </Link>
          <Link to="/directions" className={styles.ghost}>
            Все направления
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
