'use client';

import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import styles from './index.module.scss';

const MailIcon = (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
  </svg>
);

const LinkIcon = (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const CodeIcon = (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const SOCIALS = [
  { key: 'email', href: 'mailto:hello@example.com', icon: MailIcon },
  { key: 'linkedin', href: 'https://linkedin.com/', icon: LinkIcon },
  { key: 'github', href: 'https://github.com/', icon: CodeIcon },
] as const;

export default function CTABanner() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles.cta} ${inView ? styles.visible : ''}`}
    >
      <div className={styles.banner}>
        <h2 className={styles.title}>
          <span>{t('cta_banner.title_line1')}</span>
          <span>{t('cta_banner.title_line2')}</span>
        </h2>

        <div className={styles.actions}>
          <a href="#contact" className={styles.primaryBtn}>
            {t('cta_banner.cta')}
          </a>

          <div className={styles.socials}>
            {SOCIALS.map(({ key, href, icon }, i) => (
              <a
                key={key}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={styles.social}
                style={{ '--social-i': i } as React.CSSProperties}
              >
                {icon}
                <span>{t(`cta_banner.${key}`)}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
