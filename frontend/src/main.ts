import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { initI18n } from './i18n'
import { useThemeStore } from './stores/theme'
import './style.css'

initI18n()

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const themeStore = useThemeStore(pinia)
themeStore.init()

app.mount('#app')
