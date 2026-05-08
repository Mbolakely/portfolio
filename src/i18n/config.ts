import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import dico_fr from '../translation/fr/global.json';
import dico_en from '../translation/en/global.json';

export const SUPPORTED_LANGS = ['fr', 'en'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];
export const DEFAULT_LANG: SupportedLang = 'fr';
export const STORAGE_KEY = 'lang';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    interpolation: { escapeValue: false },
    lng: DEFAULT_LANG,
    fallbackLng: DEFAULT_LANG,
    defaultNS: 'global',
    resources: {
      fr: { global: dico_fr },
      en: { global: dico_en },
    },
  });
}

export default i18n;
