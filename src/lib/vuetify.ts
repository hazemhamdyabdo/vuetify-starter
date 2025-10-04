import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'
import { theme } from '../constants/theme'

import i18n from './i18n'
import { useI18n } from 'vue-i18n'

export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme,
  defaults: {
    global: {},
    VBtn: {
      color: 'primary',
      variant: 'outlined',
    },
    VCard: {
      variant: 'outlined',
    },
    VSelect: {
      variant: 'outlined',
    },
    VTextField: {
      variant: 'outlined',
    },
  },
  locale: {
    adapter: createVueI18nAdapter({
      i18n,
      useI18n,
    }),
  },
})
