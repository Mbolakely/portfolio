'use client';

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

const CodeIcon = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const PaletteIcon = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.62-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z" />
  </svg>
);

const DatabaseIcon = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
  </svg>
);

const WrenchIcon = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

type Group = {
  key: 'design' | 'frontend' | 'backend' | 'cloud_devops';
  icon: ReactNode;
  skills: readonly string[];
};

const SKILL_GROUPS: readonly Group[] = [
  {
    key: 'design',
    icon: PaletteIcon,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Recoil Toolkit', 'Redux Toolkit'],
  },
  {
    key: 'frontend',
    icon: CodeIcon,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Recoil Toolkit', 'Redux Toolkit'],
  },
  {
    key: 'backend',
    icon: DatabaseIcon,
    skills: ['Node.js', 'PostgreSQL', 'PHP', 'Redis', 'Express', 'Laravel'],
  },
  {
    key: 'cloud_devops',
    icon: WrenchIcon,
    skills: ['Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Terraform', 'Vercel'],
  },
];

export default function Skills() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`${styles.skills} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span>{t('skills.title_prefix')}</span>{' '}
            <span className={styles.accent}>{t('skills.title_accent')}</span>
          </h2>
          <p className={styles.subtitle}>{t('skills.subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.key}
              className={styles.card}
              style={{ '--card-i': idx } as React.CSSProperties}
            >
              <span className={styles.iconBadge} aria-hidden>
                {group.icon}
              </span>
              <h3 className={styles.cardTitle}>{t(`skills.categories.${group.key}`)}</h3>
              <ul className={styles.chips}>
                {group.skills.map((skill) => (
                  <li key={skill} className={styles.chip}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
