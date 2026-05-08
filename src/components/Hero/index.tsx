'use client';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import styles from './index.module.scss';

const STATS = [
  { value: '1+', key: 'years_exp' },
  { value: '6+', key: 'projects_delivered' },
  { value: '15+', key: 'technologies' },
] as const;

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            <span>{t('hero.title_prefix')}</span>
            <span className={styles.accent}>{t('hero.title_accent')}</span>
          </h1>

          <p className={styles.intro}>{t('hero.intro')}</p>

          <div className={styles.ctas}>
            <a href="#projects" className={styles.primary}>
              {t('hero.cta_primary')}
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className={styles.secondary}>
              {t('hero.cta_secondary')}
            </a>
          </div>

          <dl className={styles.stats}>
            {STATS.map(({ value, key }) => (
              <div key={key} className={styles.stat}>
                <dt className={styles.statValue}>{value}</dt>
                <dd className={styles.statLabel}>{t(`hero.stats.${key}`)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.portraitWrap}>
          <span className={styles.frame} aria-hidden />
          <Image
            src="/portrait.png"
            alt="Rakotoarivony Mbolatiana"
            width={600}
            height={800}
            priority
            className={styles.portrait}
          />
        </div>
      </div>
    </section>
  );
}
