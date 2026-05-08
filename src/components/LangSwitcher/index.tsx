'use client';

import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGS, STORAGE_KEY, DEFAULT_LANG, type SupportedLang } from '@/i18n/config';
import styles from './index.module.scss';

export default function LangSwitcher() {
  const { i18n } = useTranslation();
  const current = (i18n.language as SupportedLang) || DEFAULT_LANG;

  const change = (lang: SupportedLang) => {
    if (lang === current) return;
    i18n.changeLanguage(lang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang);
    }
  };

  return (
    <div className={styles.switcher} role="group" aria-label="Language switcher">
      {SUPPORTED_LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          className={`${styles.btn} ${current === lang ? styles.active : ''}`}
          onClick={() => change(lang)}
          aria-pressed={current === lang}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
