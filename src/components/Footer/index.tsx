'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>© {year} Mbolatiana</span>
        <span>{t('footer.rights')}</span>
      </div>
    </footer>
  );
}
