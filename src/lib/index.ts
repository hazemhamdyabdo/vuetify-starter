import type { App, Plugin } from 'vue'

import vuetify from './vuetify'
import i18n from './i18n'

const corePlugins: Plugin[] = [vuetify, i18n]

export default {
  install(app: App) {
    corePlugins.forEach((plugin) => app.use(plugin))
  },
}
