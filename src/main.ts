import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import libs from './lib'
import router from './router'
import './styles/main.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(libs)

app.mount('#app')
