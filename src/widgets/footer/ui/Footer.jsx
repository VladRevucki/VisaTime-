import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { navLinks } from '../../../shared/config/index.js';
import styles from './Footer.module.scss';
import logo from "/public/logo.png";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo} aria-label="VisaTime — на главную">
               <img className={styles.logoIcon} src={logo} alt="logo" />
            </Link>
            <p>
              Визовое агентство в Минске: Шенген, Великобритания и США под ключ —
              документы, запись и сопровождение до результата.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Навигация в подвале">
            <h3>Навигация</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a href="/#steps">Этапы оформления</a>
              </li>
              <li>
                <a href="/#contact">Бесплатная консультация</a>
              </li>
            </ul>
          </nav>

          <div className={styles.contacts}>
            <h3>Контакты</h3>
            <a href="tel:+375291234567">
              <FiPhone aria-hidden="true" /> +375 (29) 123-45-67
            </a>
            <a href="mailto:hello@visatime.by">
              <FiMail aria-hidden="true" /> hello@visatime.by
            </a>
            <p>
              <FiMapPin aria-hidden="true" /> г. Минск, ул. Немига, 122, офис 305
            </p>
            <p>
              <FiClock aria-hidden="true" /> Пн–Пт: 9:00–19:00
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} VisaTime. Все права защищены.</p>
          <p>Визовое агентство в Минске</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
