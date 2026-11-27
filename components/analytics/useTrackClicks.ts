'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';

/**
 * Site-wide click tracking via one delegated listener (used once, from the
 * layout through <AnalyticsEvents />):
 * - `call_click`     on every tel: link
 * - `whatsapp_click` on every wa.me / api.whatsapp.com link
 * Each event carries link_url, link_text and page_path (added by track()).
 *
 * One delegated listener is used instead of an onClick on each link because
 * most call and WhatsApp buttons live in server-rendered page heroes, which
 * cannot take event handlers. This catches every such link exactly once.
 * `quote_submit` fires from useLead() when a quote form succeeds.
 */
export function useTrackClicks(): void {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const linkText = (anchor.textContent || '').trim().slice(0, 80);
      if (href.startsWith('tel:')) {
        track('call_click', { link_url: href, link_text: linkText });
      } else if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        track('whatsapp_click', { link_url: href, link_text: linkText });
      }
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
