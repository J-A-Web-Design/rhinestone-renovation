// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { UPDATED } from './src/data/updated.mjs';

// Netlify sets URL to the site's primary address at build time, so canonical
// links and the sitemap follow a custom domain automatically.
const SITE_URL = process.env.URL || 'http://localhost:4321';

// The editor at /keystatic needs a server. It runs in "pnpm dev" and on Netlify.
// A build on your own computer leaves it out, because the Netlify adapter cannot
// finish on Windows without permission to create symlinks.
// Search engines are kept out until PUBLIC_LAUNCHED=true is set for the live build.
const launched = process.env.PUBLIC_LAUNCHED === 'true';

const withEditor = Boolean(process.env.NETLIFY) || process.argv.includes('dev');

export default defineConfig({
  site: SITE_URL,
  build: { inlineStylesheets: 'always' },
  adapter: process.env.NETLIFY ? netlify({ imageCDN: false }) : undefined,
  integrations: [
    sitemap({ lastmod: new Date(UPDATED) }),
    robotsTxt({ policy: [launched ? { userAgent: '*', allow: '/', disallow: '/keystatic' } : { userAgent: '*', disallow: '/' }] }),
    ...(withEditor ? [react(), keystatic()] : []),
  ],
  // Self-hosted. The font files and their licences are in src/assets/fonts.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Oswald',
      cssVariable: '--font-oswald',
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ weight: '200 700', style: 'normal', src: ['./src/assets/fonts/oswald-latin-wght-normal.woff2'] }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Source Sans 3',
      cssVariable: '--font-source-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: '200 900', style: 'normal', src: ['./src/assets/fonts/source-sans-3-latin-wght-normal.woff2'] },
        ],
      },
    },
    {
      // Alice is used only for quotes, pull quotes and taglines.
      provider: fontProviders.local(),
      name: 'Alice',
      cssVariable: '--font-alice',
      fallbacks: ['serif'],
      options: {
        variants: [{ weight: '400', style: 'normal', src: ['./src/assets/fonts/alice-latin-400-normal.woff2'] }],
      },
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
