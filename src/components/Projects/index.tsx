'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

const FILTERS = ['all', 'web', 'mobile', 'design'] as const;
type Filter = (typeof FILTERS)[number];

export default function Projects() {
  const { t } = useTranslation();
  const [active, setActive] = useState<Filter>('all');

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          <span>{t('projects.title_prefix')}</span>{' '}
          <span className={styles.accent}>{t('projects.title_accent')}</span>
        </h2>
        <div className={styles.filters} role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active === f}
              className={`${styles.filter} ${active === f ? styles.activeFilter : ''}`}
              onClick={() => setActive(f)}
            >
              {t(`projects.filters.${f}`)}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.thumb} aria-hidden />
              <h3 className={styles.cardTitle}>Project {i + 1}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
