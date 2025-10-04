import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import libs from './lib'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(libs)

app.mount('#app')
