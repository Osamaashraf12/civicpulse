// Translucent white surface for sheets and dialogs.
// There is no blur: expo-blur is not installed.
export const glass = {
  gradient: [
    "rgba(255, 255, 255, 0.96)",
    "rgba(255, 255, 255, 0.92)",
  ],
  border: "rgba(15, 110, 110, 0.22)",
  handle: "rgba(15, 110, 110, 0.28)",
} as const;
