'use client';

import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

const CATEGORIES = ['frontend', 'backend', 'database', 'tools'] as const;

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('skills.title_prefix')}</span>{' '}
          <span className={styles.accent}>{t('skills.title_accent')}</span>
        </h2>
        <div className={styles.grid}>
          {CATEGORIES.map((cat) => (
            <article key={cat} className={styles.card}>
              <h3 className={styles.cardTitle}>{t(`skills.categories.${cat}`)}</h3>
              <ul className={styles.list}>
                <li>—</li>
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
