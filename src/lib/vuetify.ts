import { useI18n } from 'vue-i18n'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'

import CheckBox from '@/assets/icons/checkbox.svg'
import CheckBoxChecked from '@/assets/icons/CheckBoxChecked.vue'
import { theme } from '../constants/theme'
import i18n from './i18n'

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases: {
      ...aliases,
      checkboxOn: CheckBoxChecked,
      checkboxOff: CheckBox,
    },
    sets: {
      mdi,
    },
  },
  display: {
  },
  theme,
  defaults: {
    global: {
      font: 'Inter',
    },
    VBtn: {
      color: 'primary',
      variant: 'outlined',
      height: '40',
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
    VDataTable: {
      hideDefaultFooter: true,
    },
  },
  locale: {
    adapter: createVueI18nAdapter({
      i18n,
      useI18n,
    }),
  },
})
