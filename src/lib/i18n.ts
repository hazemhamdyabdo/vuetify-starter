import { createI18n } from 'vue-i18n'
import { ar as vuetifyAR, en as vuetifyEN } from 'vuetify/locale'
import en from '../locales/en.json'
import ar from '../locales/ar.json'

export default createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  rtl: { ar: true },
  messages: {
    en: {
      ...vuetifyEN,
      ...en,
    },
    ar: {
      ...vuetifyAR,
      ...ar,
    },
  },
})
