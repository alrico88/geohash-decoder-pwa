import {fileURLToPath, URL} from 'node:url';
import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import {VantResolver} from '@vant/auto-import-resolver';
import {VitePWA} from 'vite-plugin-pwa';

const themeColor = '#737E96';

const icon = (src, size) => ({
  src: `./img/icons/${src}`,
  sizes: `${size}x${size}`,
  type: 'image/png',
});

export default defineConfig({
  plugins: [
    vue(),
    Components({
      // Vant styles are loaded globally in main.js (vant/lib/index.css).
      resolvers: [VantResolver({importStyle: false})],
      dts: false,
    }),
    VitePWA({
      // Same file names the Vue CLI PWA plugin emitted, so browsers that
      // installed the old app update the existing registration in place.
      filename: 'service-worker.js',
      manifestFilename: 'manifest.json',
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.ico', 'robots.txt', 'img/icons/*.png', 'img/icons/*.svg'],
      manifest: {
        name: 'Geohash decoder',
        short_name: 'Geohash decoder',
        start_url: '.',
        display: 'standalone',
        background_color: '#000000',
        theme_color: themeColor,
        icons: [
          icon('android-chrome-192x192.png', 192),
          icon('android-chrome-512x512.png', 512),
          icon('apple-touch-icon-60x60.png', 60),
          icon('apple-touch-icon-76x76.png', 76),
          icon('apple-touch-icon-120x120.png', 120),
          icon('apple-touch-icon-152x152.png', 152),
          icon('apple-touch-icon-180x180.png', 180),
          icon('apple-touch-icon.png', 180),
          icon('favicon-16x16.png', 16),
          icon('favicon-32x32.png', 32),
          icon('msapplication-icon-144x144.png', 144),
          icon('mstile-150x150.png', 150),
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,txt}'],
        cleanupOutdatedCaches: true,
        // MapLibre's bundle is larger than Workbox's 2 MiB default.
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [{
          urlPattern: /^https:\/\/tiles\.openfreemap\.org\//,
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'openfreemap',
            expiration: {maxEntries: 1000, maxAgeSeconds: 30 * 24 * 60 * 60},
          },
        }],
      },
    }),
  ],
  resolve: {
    alias: [
      {find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url))},
    ],
  },
  build: {
    outDir: 'dist',
  },
});
