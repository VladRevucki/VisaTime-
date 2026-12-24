import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiChevronDown, FiGlobe } from 'react-icons/fi';
import { metrics } from '../../../shared/config/index.js';
import ButtonCustom from '../../../shared/ui/ButtonCustom/index.js';
import styles from './SectionOne.module.scss';
import main from "/public/main.jpg";

function SectionOne() {
  const navigate = useNavigate();

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.routeLine} aria-hidden="true">
        <span />
      </div>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.tag}>
            <FiGlobe aria-hidden="true" />
            Визовое агентство в Минске
          </span>
          <h1 id="hero-title" className={styles.title}>
            Визы в Европу, Великобританию и США{' '}
            <span className={styles.titleAccent}>под ключ</span>
          </h1>
          <p className={styles.subtitle}>
            Берём на себя документы, анкеты и запись на подачу. Вы получаете визу
            без очередей, нервов и «воды» в консульстве — с одобрением 98%.
          </p>
          <div className={styles.buttons}>
            <ButtonCustom onClick={() => navigate('/contact')} ariaLabel="Рассчитать стоимость">
              Рассчитать стоимость
              <FiArrowRight aria-hidden="true" />
            </ButtonCustom>
            <a className={styles.stepsLink} href="#steps">
              Смотреть этапы
              <FiChevronDown aria-hidden="true" />
            </a>
          </div>
          <ul className={styles.metrics} aria-label="VisaTime в цифрах">
            {metrics.map((metric) => (
              <li key={metric.label} className={styles.metric}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual}>
          <div className={styles.photoCard}>
            <img
              src={main}
              alt="Паспорт и документы для поездки за границу"
              className={styles.photo}
            />
            <div className={styles.badgeTop}>
              <FiCheckCircle aria-hidden="true" />
              <span>
                <strong>98% одобрений</strong>
                <small>с первой подачи</small>
              </span>
            </div>
            <div className={styles.ticket}>
              <div>
                <small>Шенген · Польша</small>
                <strong>от 350 BYN</strong>
              </div>
              <div>
                <small>Срок</small>
                <strong>10–14 дней</strong>
              </div>
              <span className={styles.ticketPlane} aria-hidden="true">✈</span>
            </div>
          </div>
          <div className={styles.stamp} aria-hidden="true">VISATIME<br />APPROVED</div>
        </div>
      </div>
    </section>
  );
}

export default SectionOne;
