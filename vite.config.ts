import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vuetify from 'vite-plugin-vuetify'
import Unimport from 'unimport/unplugin'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    vuetify({
      autoImport: true,
      styles: {
        configFile: './src/styles/settings.scss',
      },
    }),
    Unimport.vite({
      presets: ['vue', 'vue-router', 'pinia', 'vue-i18n'],
      dts: true,
      addons: {
        vueTemplate: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
