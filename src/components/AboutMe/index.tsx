'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

export default function AboutMe() {
  const { t } = useTranslation();

  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('about.title_prefix')}</span>{' '}
          <span className={styles.accent}>{t('about.title_accent')}</span>
        </h2>
        <p className={styles.body}>{t('about.body')}</p>
      </div>
    </section>
  );
}
