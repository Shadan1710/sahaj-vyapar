import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import hi from './hi.json'

export const resources = {
  en: { translation: en },
  hi: { translation: hi },
} as const

const savedLanguage = typeof window !== 'undefined' && localStorage.getItem('sahaj-language') === 'hi' ? 'hi' : 'en'

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'en',
    supportedLngs: ['en', 'hi'],
    interpolation: { escapeValue: false },
    returnNull: false,
  })

if (typeof document !== 'undefined') {
  document.documentElement.lang = savedLanguage
  document.documentElement.classList.toggle('lang-hi', savedLanguage === 'hi')
}

export default i18n
