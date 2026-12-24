import React from 'react';
import { FiArrowRight, FiAward, FiFolder, FiMessageCircle, FiSend } from 'react-icons/fi';
import { steps } from '../../../shared/config/index.js';
import styles from './Steps.module.scss';

const stepIcons = [FiMessageCircle, FiFolder, FiSend, FiAward];

function Steps() {
  return (
    <section className={styles.section} id="steps" aria-labelledby="steps-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Как мы работаем</span>
          <h2 id="steps-title" className={styles.title}>
            От заявки до визы — 4 шага
          </h2>
          <p className={styles.lead}>
            Прозрачный процесс без сюрпризов: вы всегда понимаете, на каком этапе ваша виза
            и что происходит дальше.
          </p>
        </div>

        <ol className={styles.grid}>
          {steps.map((step, index) => {
            const Icon = stepIcons[index] || FiAward;
            return (
              <li className={styles.item} key={step.title}>
                <article className={styles.card}>
                  <div className={styles.cardHead}>
                    <span className={styles.icon} aria-hidden="true">
                      <Icon />
                    </span>
                    <span className={styles.number} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.description}</p>
                </article>
                {index < steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <FiArrowRight />
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className={styles.ctaWrap}>
          <a href="#contact" className={styles.cta}>
            Начать с бесплатной консультации
            <FiArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Steps;
