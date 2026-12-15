import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import en from './en.json';
import fr from './fr.json';
import pt from './pt.json';

const supported = ['en', 'fr', 'pt'];
const device = getLocales()[0]?.languageCode ?? 'en';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr }, pt: { translation: pt } },
  lng: supported.includes(device) ? device : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
