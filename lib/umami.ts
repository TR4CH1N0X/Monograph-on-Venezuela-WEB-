"use client";

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number>) => void;
    };
  }
}

/** Safely emit an Umami analytics event when the tracking script is configured. */
export function trackUmamiEvent(eventName: string, data?: Record<string, string | number>) {
  if (typeof window !== "undefined" && typeof window.umami?.track === "function") {
    window.umami.track(eventName, data);
  }
}
