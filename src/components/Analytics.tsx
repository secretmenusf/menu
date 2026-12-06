import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Native Hanzo Analytics bridge for SF Secret Menu.
 * Zero third-party trackers (no Google Tag Manager, no Meta Pixel, no TikTok Pixel).
 * Page views and commerce events route through Hanzo Edge / Hanzo Insights when configured.
 */

interface HanzoAnalyticsEvent {
  event: string;
  path: string;
  params?: Record<string, unknown>;
  timestamp: string;
}

declare global {
  interface Window {
    __hanzoAnalytics?: {
      events: HanzoAnalyticsEvent[];
      track: (event: string, params?: Record<string, unknown>) => void;
    };
  }
}

const HANZO_INSIGHTS_ENDPOINT = import.meta.env.VITE_HANZO_INSIGHTS_URL || '';

function emitHanzoEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;

  const payload: HanzoAnalyticsEvent = {
    event,
    path: window.location.pathname + window.location.search,
    params,
    timestamp: new Date().toISOString(),
  };

  if (!window.__hanzoAnalytics) {
    window.__hanzoAnalytics = {
      events: [],
      track: emitHanzoEvent,
    };
  }
  window.__hanzoAnalytics.events.push(payload);
  if (window.__hanzoAnalytics.events.length > 100) {
    window.__hanzoAnalytics.events.shift();
  }

  if (HANZO_INSIGHTS_ENDPOINT && typeof navigator !== 'undefined' && navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon(HANZO_INSIGHTS_ENDPOINT, blob);
    } catch {
      // Non-blocking telemetry
    }
  }
}

export const trackPageView = (path: string) => {
  emitHanzoEvent('page_view', { page_path: path });
};

export const trackEvent = (
  eventName: string,
  params?: Record<string, unknown>
) => {
  emitHanzoEvent(eventName, params);
};

export const trackAddToCart = (item: {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}) => {
  trackEvent('AddToCart', {
    content_ids: [item.id],
    content_name: item.name,
    content_type: 'product',
    value: item.price,
    currency: 'USD',
    quantity: item.quantity || 1,
  });
};

export const trackPurchase = (order: {
  orderId: string;
  value: number;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
}) => {
  trackEvent('Purchase', {
    transaction_id: order.orderId,
    value: order.value,
    currency: 'USD',
    content_ids: order.items.map((i) => i.id),
    contents: order.items.map((i) => ({
      id: i.id,
      quantity: i.quantity,
      item_price: i.price,
    })),
    num_items: order.items.reduce((sum, i) => sum + i.quantity, 0),
  });
};

export const trackSignUp = (method?: string) => {
  trackEvent('CompleteRegistration', {
    method: method || 'email',
  });
};

export const trackStartCheckout = (value: number, itemCount: number) => {
  trackEvent('InitiateCheckout', {
    value,
    currency: 'USD',
    num_items: itemCount,
  });
};

export const trackViewContent = (content: {
  id: string;
  name: string;
  category?: string;
  value?: number;
}) => {
  trackEvent('ViewContent', {
    content_ids: [content.id],
    content_name: content.name,
    content_category: content.category,
    value: content.value,
    currency: 'USD',
  });
};

export const trackSearch = (searchTerm: string) => {
  trackEvent('Search', {
    search_string: searchTerm,
  });
};

export const trackLead = (value?: number) => {
  trackEvent('Lead', {
    value: value || 0,
    currency: 'USD',
  });
};

export const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null;
};

export default Analytics;
