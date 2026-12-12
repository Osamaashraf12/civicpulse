const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(iso));
}

// "Dec 4, 2026 · 10:32 AM" in the device's time zone.
export function formatDateTime(iso: string): string {
  const date = new Date(iso);

  return `${longDateFormatter.format(date)} · ${timeFormatter.format(date)}`;
}
