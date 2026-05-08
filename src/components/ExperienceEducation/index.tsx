'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

export default function ExperienceEducation() {
  const { t } = useTranslation();

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('experience.title_prefix')}</span>{' '}
          <span className={styles.accent}>{t('experience.title_accent')}</span>
        </h2>
        <ul className={styles.timeline}>
          <li className={styles.item}>—</li>
        </ul>
      </div>
    </section>
  );
}
