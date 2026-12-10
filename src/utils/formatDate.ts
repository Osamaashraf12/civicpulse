const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(iso));
}