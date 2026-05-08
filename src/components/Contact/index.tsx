'use client';

import { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

export default function Contact() {
  const { t } = useTranslation();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('contact.title_prefix')}</span>{' '}
          <span className={styles.accent}>{t('contact.title_accent')}</span>
        </h2>
        <div className={styles.grid}>
          <form className={styles.form} onSubmit={onSubmit}>
            <input
              type="text"
              name="name"
              placeholder={t('contact.form.name')}
              required
              className={styles.input}
            />
            <input
              type="email"
              name="email"
              placeholder={t('contact.form.email')}
              required
              className={styles.input}
            />
            <input
              type="text"
              name="subject"
              placeholder={t('contact.form.subject')}
              className={styles.input}
            />
            <textarea
              name="message"
              placeholder={t('contact.form.message')}
              required
              rows={5}
              className={styles.textarea}
            />
            <button type="submit" className={styles.submit}>
              {t('contact.form.submit')}
            </button>
          </form>
          <aside className={styles.info}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>{t('contact.info.phone')}</span>
              <span>—</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>{t('contact.info.email')}</span>
              <span>—</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>{t('contact.info.address')}</span>
              <span>—</span>
            </div>
            <div className={styles.map} aria-hidden />
          </aside>
        </div>
      </div>
    </section>
  );
}
