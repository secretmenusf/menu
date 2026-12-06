/**
 * Environment variable configuration for SF Secret Menu (Hanzo Base native).
 */

import { resolveHanzoBaseHost } from '@/integrations/hanzo-base/client';

interface EnvConfig {
  VITE_HANZO_BASE_URL: string;
  VITE_SITE_VARIANT: 'menu' | 'vip';
  VITE_STRIPE_PUBLISHABLE_KEY?: string;
  VITE_EMAILJS_PUBLIC_KEY?: string;
  VITE_EMAIL_WEBHOOK_URL?: string;
}

function loadEnv(): EnvConfig {
  return {
    VITE_HANZO_BASE_URL: resolveHanzoBaseHost(),
    VITE_SITE_VARIANT: (import.meta.env.VITE_SITE_VARIANT as 'menu' | 'vip') || 'menu',
    VITE_STRIPE_PUBLISHABLE_KEY: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    VITE_EMAIL_WEBHOOK_URL: import.meta.env.VITE_EMAIL_WEBHOOK_URL,
  };
}

export const env = loadEnv();

export const hasStripe = () => !!env.VITE_STRIPE_PUBLISHABLE_KEY;
export const hasEmail = () => !!env.VITE_EMAILJS_PUBLIC_KEY || !!env.VITE_EMAIL_WEBHOOK_URL;
export const isVipSite = () => env.VITE_SITE_VARIANT === 'vip';
