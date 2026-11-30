import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Booking } from "@/lib/booking-api";
import { trackConfirmedBooking } from "@/lib/meta-pixel";

const booking = {
  id: "booking-1",
  status: "CONFIRMED",
  payment_status: "ADVANCE_PAID",
  service: "AC Service",
  package_id: "package-1",
  price: { total_paise: 65000, advance_paise: 4900, currency: "INR" },
} as Booking;

describe("Meta booking conversions", () => {
  const fbq = vi.fn();

  beforeEach(() => {
    window.fbq = fbq;
    fbq.mockClear();
    window.sessionStorage.clear();
  });

  it("reports the verified advance amount once even after a status refresh", () => {
    trackConfirmedBooking(booking);
    trackConfirmedBooking(booking);

    expect(fbq).toHaveBeenCalledTimes(2);
    expect(fbq).toHaveBeenCalledWith("track", "Schedule", expect.objectContaining({ content_ids: ["package-1"] }));
    expect(fbq).toHaveBeenCalledWith("track", "Purchase", expect.objectContaining({ value: 49, currency: "INR" }));
  });

  it("does not report a purchase for an unpaid booking or an unconfirmed payment", () => {
    trackConfirmedBooking({ ...booking, id: "booking-2", payment_status: "UNPAID" });
    trackConfirmedBooking({ ...booking, id: "booking-3", status: "AWAITING_PAYMENT" });

    expect(fbq).toHaveBeenCalledTimes(1);
    expect(fbq).toHaveBeenCalledWith("track", "Schedule", expect.any(Object));
  });
});
