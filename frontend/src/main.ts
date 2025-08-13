import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

const app = createApp(App)

app.use(createPinia())


app.config.errorHandler = (err, vm, info) => {
    console.error('Error:', err)
    console.warn('Vue instance:', vm)
    console.info('Info:', info)
}

app.component('App', App)

app.mount('#app')