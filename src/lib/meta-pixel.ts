import type { Booking } from "@/lib/booking-api";

type MetaEvent = "PageView" | "ViewContent" | "Search" | "AddToCart" | "InitiateCheckout" | "Schedule" | "Purchase" | "Contact";
type MetaParams = Record<string, string | number | string[]>;

declare global {
  interface Window {
    fbq?: (action: "track", event: MetaEvent, params?: MetaParams) => void;
  }
}

export function trackMetaEvent(event: MetaEvent, params?: MetaParams) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", event, params);
}

export function trackConfirmedBooking(booking: Booking) {
  if (booking.status !== "CONFIRMED" || typeof window === "undefined") return;

  // The same booking can be returned by both payment verification and status refresh.
  const key = `nammapros.meta.booking.${booking.id}`;
  try {
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Still report the conversion when storage is unavailable.
  }

  trackMetaEvent("Schedule", { content_name: booking.service, content_ids: [booking.package_id] });
  if (booking.payment_status === "PAID" || booking.payment_status === "ADVANCE_PAID") {
    const paidPaise = booking.payment_status === "ADVANCE_PAID"
      ? booking.price.advance_paise ?? 0
      : booking.price.total_paise;
    if (paidPaise > 0) {
      trackMetaEvent("Purchase", {
        content_name: booking.service,
        content_ids: [booking.package_id],
        value: paidPaise / 100,
        currency: booking.price.currency || "INR",
      });
    }
  }
}
