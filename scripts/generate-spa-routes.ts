import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Emits static SPA entrypoints (`dist/<route>/index.html` + `dist/404.html`)
 * so every primary route returns HTTP 200 OK on Hanzo Sites Plane
 * (preserving any custom prerendered SEO HTML already generated).
 */
const distDir = join(process.cwd(), 'dist');
const indexHtml = join(distDir, 'index.html');

copyFileSync(indexHtml, join(distDir, '404.html'));

const spaRoutes = [
  'menu',
  'reviews',
  'pricing',
  'donate',
  'about',
  'chef',
  'contact',
  'faq',
  'support',
  'login',
  'signup',
  'forgot-password',
  'order',
  'checkout',
  'profile',
  'my-orders',
  'addresses',
  'referrals',
  'preferences',
  'privacy',
  'terms',
  'refund',
  'press',
  'gift-cards',
  'gift',
  'compare',
  'brand',
  'global',
  'invite',
  'zoo-ngo',
  'regen-farm',
  'admin',
];

for (const route of spaRoutes) {
  const dir = join(distDir, route);
  const target = join(dir, 'index.html');
  mkdirSync(dir, { recursive: true });
  if (!existsSync(target)) {
    copyFileSync(indexHtml, target);
  }
}
