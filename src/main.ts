import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { createAppI18n, DEFAULT_LOCALE } from './i18n'

createApp(App).use(createPinia()).use(createAppI18n(DEFAULT_LOCALE)).mount('#app')
