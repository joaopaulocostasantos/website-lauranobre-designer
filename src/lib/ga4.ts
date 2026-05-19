"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

export function trackGenerateLead(params?: Record<string, unknown>) {
  trackEvent("generate_lead", params);
}

export function trackFormSubmit(formId: string) {
  trackEvent("form_submit", { form_id: formId });
}

export function trackCtaClick(ctaLabel: string, destination: string) {
  trackEvent("cta_click", { cta_label: ctaLabel, destination });
}
