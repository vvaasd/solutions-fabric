// @ts-check
import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';
import svgr from 'vite-plugin-svgr';
import sitemap from '@astrojs/sitemap';
import process from 'node:process';
import { loadEnv } from 'vite';
import { iconTypeGenerator, imageGenerator } from './integrations';
import partytown from '@astrojs/partytown';
import node from '@astrojs/node';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    sitemap(),
    iconTypeGenerator(),
    imageGenerator({
      imageDir: './src/assets/images',
      outputPath: './src/const/images.ts',
      supportedExtensions: ['.webp', '.jpg', '.jpeg', '.png', '.avif'],
    }),
    partytown({
      config: {
        forward: ['ym'],
      },
    }),
  ],
  site: env.SITE_URL,
  trailingSlash: 'never',
  output: 'server',
  env: {
    schema: {
      SITE_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://example.com',
      }),
      SITE_URL_DISPLAY: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://example.com',
      }),
      GOOGLE_SHEETS_URL: envField.string({
        context: 'server',
        access: 'secret',
        default: 'https://example.com',
      }),
    },
  },
  vite: {
    plugins: [svgr(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
  adapter: node({
    mode: 'standalone',
  }),
  security: {
    checkOrigin: false, //! false dev-only
  },
});
