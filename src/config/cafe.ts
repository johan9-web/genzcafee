/**
 * Where table bookings are delivered. Set these in `.env.local` for local
 * dev, and in Vercel → Project → Settings → Environment Variables for the
 * live site. See `.env.example`.
 */

/** Cafe WhatsApp number in international format, digits only (e.g. 919876543210). */
function normaliseWhatsApp(raw: string | undefined): string | null {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (!digits) return null;
  // A bare 10-digit Indian mobile gets the +91 country code.
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export const cafeWhatsApp = normaliseWhatsApp(import.meta.env.VITE_CAFE_WHATSAPP);

/**
 * Optional URL that receives each booking as a JSON POST — e.g. a Formspree
 * form (https://formspree.io/f/xxxxxxx), which emails the owner and keeps a log.
 */
export const bookingEndpoint =
  import.meta.env.VITE_BOOKING_ENDPOINT?.trim() || null;

export const bookingsConnected = Boolean(cafeWhatsApp || bookingEndpoint);
