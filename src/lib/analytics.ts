export type AnalyticsEventName =
  | "generate_prompt"
  | "copy_prompt"
  | "platform_selected"
  | "example_clicked";

type AnalyticsProperties = Record<string, string | number | boolean | null>;

export function trackEvent(
  eventName: AnalyticsEventName,
  properties: AnalyticsProperties = {},
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent("videopromptlab:event", {
      detail: { eventName, properties, timestamp: new Date().toISOString() },
    }),
  );

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", eventName, properties);
  }
}
