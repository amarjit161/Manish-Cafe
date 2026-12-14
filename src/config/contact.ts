import { CAFE_CLOSE_HOUR, CAFE_OPEN_HOUR } from "@/lib/site-data";

/*
 * Public contact details shown across the redesigned site.
 * Real café details. Opening hours come from site-data.ts.
 */

/** WhatsApp / phone number in international format, digits only (no "+"). */
export const WHATSAPP_NUMBER = "919911992968";
export const PHONE_TEL = `+${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "+91 99119 92968";
export const ADDRESS = "A-10, Street No. 5, near Baba Balak Nath Mandir, Chander Vihar, Mandawali, Delhi, 110092";
/** Google Maps link for the address. Empty = map card is not clickable. */
export const MAPS_URL = "https://share.google/9eLhiHDEzrXwQaUHD";

/** Justdial listing, linked from the Visit section. */
export const JUSTDIAL_URL =
  "https://www.justdial.com/Delhi/Manish-Cyber-Cafe-Near-Baba-Balak-Nath-Mandir-Chander-Vihar-Indraprastha-Extension/011PXX11-XX11-150414185116-M2V4_BZDET";

/** Social profiles. An empty string hides that icon (no dead links). */
export const SOCIAL_LINKS = {
  instagram: "", // none yet; add a URL to show the icon
  facebook: "https://www.facebook.com/manishcybercafedelhi/",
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
