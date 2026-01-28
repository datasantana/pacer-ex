import { createApp } from 'vue'
import 'mapbox-gl/dist/mapbox-gl.css';
import './style.css'
import App from './App.vue'
import store from './store'

createApp(App).use(store).mount('#app')
