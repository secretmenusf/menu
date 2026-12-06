/**
 * Environment variable configuration for SF Secret Menu (100% Native Hanzo Stack).
 */

import { resolveHanzoBaseHost } from '@/integrations/hanzo-base/client';

interface EnvConfig {
  VITE_HANZO_BASE_URL: string;
  VITE_SITE_VARIANT: 'menu' | 'vip';
  VITE_STRIPE_PUBLISHABLE_KEY?: string;
  VITE_HANZO_INSIGHTS_URL?: string;
}

function loadEnv(): EnvConfig {
  return {
    VITE_HANZO_BASE_URL: resolveHanzoBaseHost(),
    VITE_SITE_VARIANT: (import.meta.env.VITE_SITE_VARIANT as 'menu' | 'vip') || 'menu',
    VITE_STRIPE_PUBLISHABLE_KEY: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    VITE_HANZO_INSIGHTS_URL: import.meta.env.VITE_HANZO_INSIGHTS_URL,
  };
}

export const env = loadEnv();

export const hasStripe = () => !!env.VITE_STRIPE_PUBLISHABLE_KEY;
export const hasEmail = () => true;
export const isVipSite = () => env.VITE_SITE_VARIANT === 'vip';
