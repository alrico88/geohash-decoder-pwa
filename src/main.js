import {createApp} from 'vue';
import {registerSW} from 'virtual:pwa-register';
import {setWorkerUrl} from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import App from './App.vue';
import router from './router';
import pinia from './store';

import 'vant/lib/index.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import './assets/main.scss';

setWorkerUrl(maplibreWorkerUrl);

createApp(App).use(pinia).use(router).mount('#app');

registerSW({immediate: true});
