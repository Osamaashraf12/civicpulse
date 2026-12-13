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

// "Today, 6:15 PM", "Yesterday, 6:15 PM" or "Dec 2, 11:20 AM".
// The year is added when it is not the current one.
export function formatNotificationTime(
  iso: string,
  now: Date = new Date()
): string {
  const date = new Date(iso);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  let day: string;

  if (date.toDateString() === now.toDateString()) {
    day = "Today";
  } else if (date.toDateString() === yesterday.toDateString()) {
    day = "Yesterday";
  } else if (date.getFullYear() === now.getFullYear()) {
    day = shortDateFormatter.format(date);
  } else {
    day = longDateFormatter.format(date);
  }

  return `${day}, ${timeFormatter.format(date)}`;
}
