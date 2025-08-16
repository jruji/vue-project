import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import store from "./stores";
import "bootstrap/dist/css/bootstrap.min.css";
import App from './App.vue'
import router from './router'
import { config } from "../config";


const app = createApp(App)
app.config.globalProperties.$url = config.serverUrl1
app.use(createPinia())
app.use(router)
app.use(store)


app.mount('#app')
