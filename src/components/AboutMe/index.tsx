'use client';

import { Trans, useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

const STATS = [
  { value: '50+', key: 'projects_completed' },
  { value: '12k+', key: 'commits_made' },
  { value: '10+', key: 'open_source_contribs' },
] as const;

export default function AboutMe() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`${styles.about} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            <span>{t('about.title_prefix')}</span>
            <span className={styles.accent}>{t('about.title_accent')}</span>
          </h2>
          <span className={styles.bar} aria-hidden />
        </div>

        <div className={styles.content}>
          <span className={styles.quote} aria-hidden>
            &rdquo;
          </span>

          <p className={styles.bodyFirst}>
            <Trans
              i18nKey="about.body_first"
              components={{ em: <em className={styles.highlight} /> }}
            />
          </p>

          <p className={styles.bodySecond}>{t('about.body_second')}</p>

          <dl className={styles.stats}>
            {STATS.map(({ value, key }) => (
              <div key={key} className={styles.stat}>
                <dt className={styles.statValue}>{value}</dt>
                <dd className={styles.statLabel}>{t(`about.stats.${key}`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
