import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'barber-website-mock',
    compatibilityDate: '2026-12-15',
  },
});