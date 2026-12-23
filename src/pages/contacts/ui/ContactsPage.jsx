import React from 'react';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import Form from '../../../features/lead-form/index.js';
import styles from './ContactsPage.module.scss';

function ContactsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="contacts-title">
        <div className={styles.container}>
          <span className={styles.tag}>Контакты</span>
          <h1 id="contacts-title" className={styles.title}>
            Свяжитесь с VisaTime
          </h1>
          <p className={styles.lead}>
            Позвоните, напишите или оставьте заявку в форме — консультант перезвонит
            в течение 15 минут в рабочее время и ответит на вопросы по вашей визе.
          </p>

          <div className={styles.layout}>
            <aside className={styles.info} aria-label="Контактная информация">
              <a className={styles.contactCard} href="tel:+375291234567">
                <span className={styles.icon} aria-hidden="true">
                  <FiPhone />
                </span>
                <span>
                  <strong>+375 (29) 123-45-67</strong>
                  <small>Ежедневно с 9:00 до 19:00</small>
                </span>
              </a>

              <a className={styles.contactCard} href="mailto:hello@visatime.by">
                <span className={styles.icon} aria-hidden="true">
                  <FiMail />
                </span>
                <span>
                  <strong>hello@visatime.by</strong>
                  <small>Ответим в течение часа в рабочее время</small>
                </span>
              </a>

              <div className={styles.contactCard}>
                <span className={styles.icon} aria-hidden="true">
                  <FiMapPin />
                </span>
                <span>
                  <strong>г. Минск, ул. Немига, 122, офис 305</strong>
                  <small>Офис VisaTime — приём по предварительной записи</small>
                </span>
              </div>

              <div className={styles.contactCard}>
                <span className={styles.icon} aria-hidden="true">
                  <FiClock />
                </span>
                <span>
                  <strong>Часы работы офиса</strong>
                  <small>Пн–Пт: 9:00–19:00</small>
                  <small>Сб: 10:00–15:00</small>
                  <small>Вс: выходной</small>
                </span>
              </div>
            </aside>

            <div className={styles.formCard}>
              <span className={styles.formTag}>Бесплатная консультация</span>
              <h2 className={styles.formTitle}>Оставьте заявку</h2>
              <p className={styles.formLead}>
                Укажите, куда планируете поездку, — мы рассчитаем стоимость и сроки для вашего случая.
              </p>
              {/* Form без prefill */}
              <Form compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactsPage;
