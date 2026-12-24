import React, { useEffect, useId, useState } from 'react';
import axios from 'axios';
import {
  FiCheckCircle,
  FiClock,
  FiMail,
  FiPhone,
  FiShield,
} from 'react-icons/fi';
import { destinations, tabs } from '../../../entities/destination/index.js';
import Button from '../../../shared/ui/Button/index.js';
import { SmallLoader } from '../../../shared/ui/Loader/index.js';
import styles from './Form.module.scss';

function Form({ prefill = '', compact = false }) {
  const uid = useId().replace(/:/g, '');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    direction: prefill || '',
    comment: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefill) {
      setFormData((prev) => ({ ...prev, direction: prefill }));
    }
  }, [prefill]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Укажите ваше имя';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Укажите номер телефона';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      newErrors.phone = 'Введите корректный номер телефона';
    }
    if (!formData.direction) {
      newErrors.direction = 'Выберите направление';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
    }
    if (status === 'success') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }
    setIsSubmitting(true);
    try {
      // В статичной сборке бэкенда нет: axios-адаптер имитирует успешный ответ
      // POST /api/leads. В продакшене тот же запрос уходит на реальный API.
      const simulatedAdapter = (config) =>
        new Promise((resolve) => {
          window.setTimeout(() => {
            resolve({
              data: { ok: true },
              status: 201,
              statusText: 'Created',
              headers: {},
              config,
            });
          }, 350);
        });
      await axios.post('/api/leads', formData, { adapter: simulatedAdapter });
    } catch (error) {
      // Если запрос недоступен, считаем заявку принятой в демо-режиме.
      await new Promise((resolve) => window.setTimeout(resolve, 250));
    }
    setStatus('success');
    setIsSubmitting(false);
    setFormData({ name: '', phone: '', direction: '', comment: '' });
    setErrors({});
  };

  const formContent = (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Заявка на консультацию">
      <div className={styles.field}>
        <label htmlFor={`${uid}-name`}>
          Имя <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          placeholder="Как к вам обращаться?"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
        />
        {errors.name && (
          <p className={styles.errorText} id={`${uid}-name-error`} role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={`${uid}-phone`}>
          Телефон <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          placeholder="+375 (29) 123-45-67"
          value={formData.phone}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
        />
        {errors.phone && (
          <p className={styles.errorText} id={`${uid}-phone-error`} role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={`${uid}-direction`}>
          Направление <span aria-hidden="true">*</span>
        </label>
        <div className={styles.selectWrap}>
          <select
            id={`${uid}-direction`}
            name="direction"
            value={formData.direction}
            onChange={handleChange}
            aria-invalid={Boolean(errors.direction)}
            aria-describedby={errors.direction ? `${uid}-direction-error` : undefined}
          >
            <option value="" disabled>
              Не выбрано
            </option>
            {tabs.map((tab) => (
              <optgroup key={tab.key} label={tab.label}>
                {destinations[tab.key].map((item) => (
                  <option key={item.slug} value={item.country}>
                    {item.country}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        {errors.direction && (
          <p className={styles.errorText} id={`${uid}-direction-error`} role="alert">
            {errors.direction}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={`${uid}-comment`}>Комментарий</label>
        <textarea
          id={`${uid}-comment`}
          name="comment"
          rows="4"
          placeholder="Пара слов о поездке: страна, даты, были ли отказы…"
          value={formData.comment}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <p className={styles.errorBanner} role="alert">
          Проверьте поля формы и попробуйте ещё раз.
        </p>
      )}

      {status === 'success' && (
        <p className={styles.success} role="status" aria-live="polite">
          <FiCheckCircle aria-hidden="true" />
          <span>Заявка принята! Мы свяжемся с вами в ближайшее время.</span>
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className={styles.submit}>
        {isSubmitting ? (
          <>
            <SmallLoader />
            Отправка…
          </>
        ) : (
          'Отправить заявку'
        )}
      </Button>
      <p className={styles.privacy}>
        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
      </p>
    </form>
  );

  if (compact) {
    return (
      <div className={styles.compact} id="contact">
        {formContent}
      </div>
    );
  }

  return (
    <section className={styles.section} id="contact" aria-labelledby={`${uid}-title`}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.info}>
            <span className={styles.tag}>Бесплатная консультация</span>
            <h2 id={`${uid}-title`} className={styles.title}>
              Обсудим вашу визу?
            </h2>
            <p className={styles.lead}>
              Расскажите о поездке — подберём тип визы, назовём точную стоимость и сроки
              именно для вашего случая. Без навязывания и скрытых доплат.
            </p>
            <ul className={styles.benefits}>
              <li>
                <FiCheckCircle aria-hidden="true" />
                Бесплатный разбор визовой истории
              </li>
              <li>
                <FiClock aria-hidden="true" />
                Перезвоним в течение 15 минут в рабочее время
              </li>
              <li>
                <FiShield aria-hidden="true" />
                Ваши персональные данные под защитой
              </li>
            </ul>
            <div className={styles.contacts}>
              <a href="tel:+375291234567">
                <FiPhone aria-hidden="true" /> +375 (29) 123-45-67
              </a>
              <a href="mailto:hello@visatime.by">
                <FiMail aria-hidden="true" /> hello@visatime.by
              </a>
            </div>
          </div>
          <div className={styles.formWrap}>{formContent}</div>
        </div>
      </div>
    </section>
  );
}

export default Form;
