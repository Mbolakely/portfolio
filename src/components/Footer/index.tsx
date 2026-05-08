'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

const ArrowUpIcon = (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copyright}>
          © {year} Rakotoarivony Mbolatiana, {t('footer.signature')}
        </span>
        <a
          href="#home"
          className={styles.toTop}
          aria-label={t('footer.back_to_top')}
        >
          {ArrowUpIcon}
        </a>
      </div>
    </footer>
  );
}
