import { CAFE_CLOSE_HOUR, CAFE_OPEN_HOUR } from "@/lib/site-data";

/*
 * Public contact details shown across the redesigned site.
 * PLACEHOLDERS: replace these with the café's real details. No real phone,
 * WhatsApp, address or social links exist anywhere in the codebase yet.
 */

/** WhatsApp / phone number in international format, digits only (no "+"). */
export const WHATSAPP_NUMBER = "910000000000"; // PLACEHOLDER
export const PHONE_TEL = `+${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "+91 XXXXX XXXXX"; // PLACEHOLDER
export const ADDRESS = "[Street Address], [Locality], [City, PIN]"; // PLACEHOLDER
/** Google Maps link for the address. Empty = map card is not clickable. */
export const MAPS_URL = ""; // PLACEHOLDER

/** Social profiles. An empty string hides that icon (no dead links). */
export const SOCIAL_LINKS = {
  instagram: "", // PLACEHOLDER
  facebook: "", // PLACEHOLDER
} as const;

function shortHour(hour: number) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}${hour < 12 ? "AM" : "PM"}`;
}

/** e.g. "9AM–11PM", from the real opening hours in site-data.ts. */
export const HOURS_RANGE = `${shortHour(CAFE_OPEN_HOUR)}–${shortHour(CAFE_CLOSE_HOUR)}`;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
