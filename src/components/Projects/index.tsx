'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

const SHOW_SOURCE_CODE = false;

const FILTERS = ['all', 'frontend', 'fullstack', 'design', 'web3'] as const;
type Filter = (typeof FILTERS)[number];
type ProjectCategory = Exclude<Filter, 'all'>;

type Project = {
  id: string;
  category: ProjectCategory;
  tech: string[];
  liveUrl: string;
  sourceUrl: string;
  thumbVariant: 1 | 2 | 3 | 4 | 5 | 6;
};

const PROJECTS: Project[] = [
  {
    id: 'quantum_dashboard',
    category: 'frontend',
    tech: ['React', 'D3.js', 'WebGL'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 1,
  },
  {
    id: 'nexus_ecommerce',
    category: 'fullstack',
    tech: ['Next.js', 'Stripe', 'PostgreSQL'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 2,
  },
  {
    id: 'cipher_vault',
    category: 'fullstack',
    tech: ['Go', 'Docker', 'Redis'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 3,
  },
  {
    id: 'apex_analytics',
    category: 'fullstack',
    tech: ['Python', 'AWS', 'PyTorch'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 4,
  },
  {
    id: 'volt_messenger',
    category: 'fullstack',
    tech: ['Socket.io', 'Express', 'Vue'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 5,
  },
  {
    id: 'orbit_portal',
    category: 'fullstack',
    tech: ['Terraform', 'Kubernetes', 'GCP'],
    liveUrl: '#',
    sourceUrl: '#',
    thumbVariant: 6,
  },
];

export default function Projects() {
  const { t } = useTranslation();
  const [active, setActive] = useState<Filter>('all');
  const { ref, inView } = useInView<HTMLElement>();

  const visible =
    active === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      ref={ref}
      className={`${styles.projects} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span>{t('projects.title_prefix')}</span>{' '}
            <span className={styles.accent}>{t('projects.title_accent')}</span>
          </h2>
          <p className={styles.subtitle}>{t('projects.subtitle')}</p>
        </div>

        <div className={styles.filters} role="tablist">
          {FILTERS.map((f, i) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active === f}
              className={`${styles.filter} ${active === f ? styles.activeFilter : ''}`}
              style={{ '--filter-i': i } as React.CSSProperties}
              onClick={() => setActive(f)}
            >
              {t(`projects.filters.${f}`)}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((project, idx) => (
            <article
              key={project.id}
              className={styles.card}
              style={{ '--card-i': idx } as React.CSSProperties}
            >
              <div
                className={`${styles.thumb} ${styles[`thumb${project.thumbVariant}`]}`}
                aria-hidden
              />
              <div className={styles.body}>
                <ul className={styles.tech}>
                  {project.tech.map((tech) => (
                    <li key={tech} className={styles.techChip}>
                      {tech}
                    </li>
                  ))}
                </ul>
                <h3 className={styles.cardTitle}>
                  {t(`projects.items.${project.id}.title`)}
                </h3>
                <p className={styles.cardDescription}>
                  {t(`projects.items.${project.id}.description`)}
                </p>
                <div className={styles.actions}>
                  <a
                    href={project.liveUrl}
                    className={styles.primaryBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('projects.actions.view_live')}
                  </a>
                  {SHOW_SOURCE_CODE && (
                    <a
                      href={project.sourceUrl}
                      className={styles.secondaryBtn}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('projects.actions.source_code')}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
