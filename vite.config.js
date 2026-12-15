import staticSeo from './build/static-seo';
import vue from '@vitejs/plugin-vue';
import ViteFonts from 'unplugin-fonts/vite';
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify';

import dotenv from "dotenv";
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';


dotenv.config();


export default defineConfig({
  plugins: [
    vue({
      template: { transformAssetUrls }
    }),
    vuetify({
      autoImport: true,
      styles: {
        configFile: 'src/styles/settings.scss'
      }
    }),
    staticSeo(),
    ViteFonts({
      google: {
        families: [
          {
            name: 'Roboto',
            styles: 'ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
    extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue', '.md']
  },
  server: {
    port: 3000
  },
  build: {
    outDir: 'dist'
  }
});
