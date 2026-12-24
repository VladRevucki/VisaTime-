import React, { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { faqs } from '../../../shared/config/index.js';
import styles from './FAQ.module.scss';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleQuestion = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className={styles.section} id="faq" aria-labelledby="faq-title">
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <span className={styles.tag}>Вопросы и ответы</span>
            <h2 id="faq-title" className={styles.title}>
              Частые вопросы о визах
            </h2>
            <p className={styles.lead}>
              Не нашли ответ на свой вопрос? Оставьте заявку — консультант VisaTime
              разберёт вашу ситуацию бесплатно и без навязывания услуг.
            </p>
            <a href="#contact" className={styles.askLink}>
              Задать вопрос специалисту
            </a>
          </div>

          <div className={styles.list}>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.q}
                  className={isOpen ? `${styles.item} ${styles.itemOpen}` : styles.item}
                >
                  <h3 className={styles.questionWrap}>
                    <button
                      type="button"
                      className={styles.question}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => toggleQuestion(index)}
                    >
                      <span>{faq.q}</span>
                      <span className={styles.icon} aria-hidden="true">
                        {isOpen ? <FiMinus /> : <FiPlus />}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      className={styles.answer}
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                    >
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
