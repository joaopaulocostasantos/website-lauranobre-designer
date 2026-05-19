"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export function pixelTrack(
  event: string,
  params?: Record<string, unknown>,
  eventId?: string
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  if (eventId) {
    window.fbq("track", event, params ?? {}, { eventID: eventId });
  } else {
    window.fbq("track", event, params ?? {});
  }
}

export function pixelPageView() {
  pixelTrack("PageView");
}

export function pixelLead(eventId: string) {
  pixelTrack("Lead", {}, eventId);
}

export function pixelContact(eventId?: string) {
  pixelTrack("Contact", {}, eventId);
}
