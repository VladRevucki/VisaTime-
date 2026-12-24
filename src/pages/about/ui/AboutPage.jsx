import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiShield, FiUsers } from 'react-icons/fi';
import { aboutStats } from '../../../shared/config/index.js';
import styles from './AboutPage.module.scss';
import europe from "/public/europe.jpg";

function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.container}>
          <span className={styles.tag}>О нас</span>
          <h1 id="about-title" className={styles.title}>
            Команда, которая доводит визу до паспорта
          </h1>
          <p className={styles.lead}>
            VisaTime — визовое агентство в Минске. Мы помогаем белорусам путешествовать,
            учиться и работать в Европе, Великобритании и США: проверяем документы,
            заполняем анкеты и сопровождаем подачу до решения консульства.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-label="О команде VisaTime">
        <div className={styles.container}>
          <div className={styles.grid}>
            <img
              src={europe}
              alt="Историческая улица европейского города"
              className={styles.photo}
            />
            <div className={styles.text}>
              <h2>Не «помогаем с анкетой», а отвечаем за результат</h2>
              <p>
                Каждый консультант VisaTime ведёт кейсы лично: изучает визовую историю,
                смотрит документы до подачи и честно предупреждает, если пакет слабый.
                Лучше усилить его заранее, чем получать отказ и объяснять его после.
              </p>
              <p>
                Работаем с туристическими, гостевыми, деловыми и студенческими визами.
                Для США готовим к собеседованию, для Великобритании заполняем онлайн-анкеты
                и загружаем документы, для Шенгена подбираем страну подачи под маршрут.
              </p>
              <ul className={styles.values}>
                <li>
                  <FiCheckCircle aria-hidden="true" />
                  Честная оценка шансов до начала работы
                </li>
                <li>
                  <FiShield aria-hidden="true" />
                  Конфиденциальность персональных данных
                </li>
                <li>
                  <FiUsers aria-hidden="true" />
                  Один персональный менеджер на весь процесс
                </li>
              </ul>
            </div>
          </div>

          <ul className={styles.stats} aria-label="VisaTime в цифрах">
            {aboutStats.map((stat) => (
              <li key={stat.label} className={styles.stat}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="about-cta-title">
        <div className={styles.container}>
          <div className={styles.cta}>
            <div>
              <h2 id="about-cta-title">Готовы начать с бесплатной консультации?</h2>
              <p>
                Расскажите, куда планируете поездку, — подберём визу, сроки и точную
                стоимость именно для вашего случая.
              </p>
            </div>
            <div className={styles.ctaButtons}>
              <Link to="/contact" className={styles.ctaPrimary}>
                Оставить заявку
                <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/directions" className={styles.ctaGhost}>
                Все направления
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
