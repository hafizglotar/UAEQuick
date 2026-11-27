// Conversion-event tracking. GA4 is loaded once in app/layout.tsx through
// <GoogleAnalytics /> from @next/third-parties; this module only sends events.
import { sendGAEvent } from '@next/third-parties/google';
import { track as vercelTrack } from '@vercel/analytics';

type Params = Record<string, string | undefined>;

/**
 * Send a conversion event to GA4 (and mirror it to Vercel Web Analytics).
 * Every event carries `page_path` so calls, WhatsApp clicks and quote
 * submissions can be attributed to the page they happened on.
 *
 * Events in use: `call_click`, `whatsapp_click`, `quote_submit`, `generate_lead`.
 */
export const track = (name: string, params: Params = {}): void => {
  if (typeof window === 'undefined') return;
  const payload: Record<string, string> = { page_path: location.pathname };
  for (const [k, v] of Object.entries(params)) if (v !== undefined) payload[k] = v;
  try {
    sendGAEvent('event', name, payload);
    vercelTrack(name, payload);
  } catch {
    // never let analytics break a conversion click
  }
};
