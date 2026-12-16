import { HUBSPOT_CONSULTATION_URL } from "@/lib/constants";

/**
 * The 75-minute Strategy Consultation booking page. Blue Stars shares it privately after the
 * Initial Consultation, so the public site and the chatbot must never link to it. Older blog
 * posts (imported from WordPress) still point there, under both HubSpot hosts and with
 * tracking parameters, so this matches every variant.
 */
const STRATEGY_BOOKING_RE =
  /https?:\/\/meetings(?:-[a-z0-9]+)?\.hubspot\.com\/bluestars\/discovery-session[^"'\s<>)\\]*/gi;

export function isStrategyBookingUrl(url: string): boolean {
  STRATEGY_BOOKING_RE.lastIndex = 0;
  return STRATEGY_BOOKING_RE.test(url);
}

/** Points any Strategy Consultation booking link in a piece of HTML at the Initial Consultation. */
export function rewriteLegacyBookingLinks(html: string): string {
  return html.replace(STRATEGY_BOOKING_RE, HUBSPOT_CONSULTATION_URL);
}

/** Links the chatbot may show: pages on this site, or the Initial Consultation booking page. */
export function isSafeChatLink(href: string | undefined | null): href is string {
  if (!href) return false;
  if (href === HUBSPOT_CONSULTATION_URL) return true;
  return href.startsWith("/") && !href.startsWith("//") && !isStrategyBookingUrl(href);
}
