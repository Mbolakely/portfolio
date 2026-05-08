'use client';

import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const CONTACT = {
  email: 'mbolatianarakoto02@gmail.com',
  phone: '+261 34 10 385 91',
  location: 'Tanambao, Fianarantsoa',
};

const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/' },
  { key: 'github', label: 'GitHub', href: 'https://github.com/' },
  { key: 'facebook', label: 'Facebook', href: 'https://facebook.com/' },
];

const MailIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const PhoneIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const PinIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowRightIcon = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export default function Contact() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLElement>();
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    };

    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    } finally {
      window.setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`${styles.contact} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span>{t('contact.title_prefix')}</span>{' '}
            <span className={styles.accent}>{t('contact.title_accent')}</span>
          </h2>
          <p className={styles.subtitle}>{t('contact.subtitle')}</p>
        </div>

        <div className={styles.grid}>
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="contact-name">
                  {t('contact.form.full_name_label')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className={styles.input}
                  placeholder={t('contact.form.full_name_placeholder')}
                  required
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="contact-email">
                  {t('contact.form.email_label')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className={styles.input}
                  placeholder={t('contact.form.email_placeholder')}
                  required
                />
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label} htmlFor="contact-message">
                  {t('contact.form.message_label')}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={styles.textarea}
                  placeholder={t('contact.form.message_placeholder')}
                  required
                  rows={4}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                t('contact.form.sending')
              ) : (
                <>
                  {t('contact.form.submit')}
                  {ArrowRightIcon}
                </>
              )}
            </button>

            {status === 'success' && (
              <p className={`${styles.statusMsg} ${styles.statusSuccess}`} role="status">
                {t('contact.form.success')}
              </p>
            )}
            {status === 'error' && (
              <p className={`${styles.statusMsg} ${styles.statusError}`} role="alert">
                {t('contact.form.error')}
              </p>
            )}
          </form>

          <aside className={styles.info}>
            <div className={styles.infoRow}>
              <span className={styles.infoIcon} aria-hidden>{MailIcon}</span>
              <div className={styles.infoBody}>
                <span className={styles.infoLabel}>{t('contact.info.email_label')}</span>
                <a href={`mailto:${CONTACT.email}`} className={styles.infoValue}>
                  {CONTACT.email}
                </a>
              </div>
            </div>

            <div className={styles.infoRow}>
              <span className={styles.infoIcon} aria-hidden>{PhoneIcon}</span>
              <div className={styles.infoBody}>
                <span className={styles.infoLabel}>{t('contact.info.phone_label')}</span>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className={styles.infoValue}>
                  {CONTACT.phone}
                </a>
              </div>
            </div>

            <div className={styles.infoRow}>
              <span className={styles.infoIcon} aria-hidden>{PinIcon}</span>
              <div className={styles.infoBody}>
                <span className={styles.infoLabel}>{t('contact.info.location_label')}</span>
                <span className={styles.infoValue}>{CONTACT.location}</span>
              </div>
            </div>

            <div className={styles.divider} aria-hidden />

            <div className={styles.socialsBlock}>
              <span className={styles.infoLabel}>{t('contact.info.socials_label')}</span>
              <ul className={styles.socials}>
                {SOCIALS.map(({ key, label, href }) => (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.map} aria-hidden />
          </aside>
        </div>
      </div>
    </section>
  );
}
