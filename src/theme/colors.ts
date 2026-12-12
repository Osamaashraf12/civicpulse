// Shared color tokens.
export const colors = {
  background: "#F6F7F8",
  surface: "#FFFFFF",
  border: "#E1E5EA",
  borderStrong: "#7C8896",
  text: "#17212B",
  textSecondary: "#3A4450",
  textMuted: "#5B6773",
  textOnPrimary: "#FFFFFF",
  primary: "#0F6E6E",
  primaryTint: "#E3F1F1",
  disabledBg: "#E1E5EA",
  disabledText: "#5B6773",
  scrim: "rgba(23, 33, 43, 0.30)",
  mapPlaceholder: "#E9EFEA",
  skeleton: "#E4E8EC",
  skeletonHighlight: "#EEF1F3",
  // Button and inactive dot on the dark photo viewer.
  onDarkControl: "rgba(255, 255, 255, 0.18)",
  onDarkDot: "rgba(255, 255, 255, 0.40)",

  // Status colors are grouped together into another object.
  status: {
    info: {
      bg: "#E1EEFB",
      fg: "#0B4F8A",
      border: "#B9D6F2",
      card: "#EEF5FC",
    },
    warning: {
      bg: "#FFF1CC",
      fg: "#7A4B00",
      border: "#F0D68A",
      card: "#FFF8E5",
    },
    danger: {
      bg: "#FCE8E6",
      fg: "#B42318",
      border: "#F3B7B1",
    },
    success: {
      bg: "#DDF3E4",
      fg: "#166534",
      border: "#A8DDB9",
      card: "#F1FAF4",
    },
    approved: {
      bg: "#DDF0EE",
      fg: "#0B5A5A",
    },
    resolved: {
      bg: "#EDE7F8",
      fg: "#5A2E98",
    },
    reopened: {
      bg: "#FFE8D6",
      fg: "#9A3412",
      border: "#F4C7A3",
      card: "#FFF5EC",
    },
    neutral: {
      bg: "#E6E9ED",
      fg: "#3A4450",
    },
    closed: {
      bg: "#3A4450",
      fg: "#FFFFFF",
    },
  },
} as const;
