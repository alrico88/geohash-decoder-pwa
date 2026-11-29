import {createRouter, createWebHashHistory} from 'vue-router';
import Decode from '../views/Decode.vue';
import Encode from '../views/Encode.vue';
import Position from '../views/Position.vue';
import Options from '../views/Options.vue';

const routes = [
  {
    path: '/',
    name: 'Decode',
    component: Decode,
  },
  {
    path: '/encode',
    name: 'Encode',
    component: Encode,
  },
  {
    path: '/position',
    name: 'Position',
    component: Position,
  },
  {
    path: '/options',
    name: 'Options',
    component: Options,
  },
];

// Vue Router 3 defaulted to hash mode, so keep it for existing URLs (/#/encode).
export default createRouter({
  history: createWebHashHistory(),
  routes,
});
