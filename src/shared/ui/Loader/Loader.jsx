import React, { memo } from 'react';
import styles from './Loader.module.scss';

export const SmallLoader = memo(function SmallLoader() {
  return (
    <span className={styles.smallSpinner} role="status" aria-label="Загрузка" />
  );
});

const Loader = memo(function Loader() {
  return (
    <div className={styles.loader} role="status" aria-live="polite" aria-label="Загрузка страницы">
      <span className={styles.spinner} aria-hidden="true" />
      <p>Загрузка …</p>
    </div>
  );
});

export default Loader;
