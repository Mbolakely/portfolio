'use client';

import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

type Entry = {
  period: string;
  title: string;
  subtitle: string;
  points: string[];
};

export default function ExperienceEducation() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLElement>();

  const entries = t('experience.entries', { returnObjects: true }) as unknown as Entry[];

  return (
    <section
      id="experience"
      ref={ref}
      className={`${styles.experience} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.titleWrap}>
          <span className={styles.bar} aria-hidden />
          <h2 className={styles.title}>
            <span>{t('experience.title_prefix')}</span>
            <span className={styles.accent}>{t('experience.title_accent')}</span>
          </h2>
        </div>

        <ol className={styles.timeline}>
          {entries.map((entry, idx) => (
            <li
              key={`${entry.period}-${entry.title}`}
              className={styles.entry}
              style={{ '--entry-i': idx } as React.CSSProperties}
            >
              <span className={styles.period}>{entry.period}</span>
              <h3 className={styles.entryTitle}>{entry.title}</h3>
              <p className={styles.entrySubtitle}>{entry.subtitle}</p>
              <ul className={styles.points}>
                {entry.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
