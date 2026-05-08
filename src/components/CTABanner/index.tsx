'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

export default function CTABanner() {
  const { t } = useTranslation();

  return (
    <section className={styles.cta}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('cta_banner.title_line1')}</span>
          <span>{t('cta_banner.title_line2')}</span>
        </h2>
        <a href="#contact" className={styles.button}>
          {t('cta_banner.button')}
        </a>
      </div>
    </section>
  );
}
