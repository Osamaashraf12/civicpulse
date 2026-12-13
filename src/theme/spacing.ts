// Space between elements.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

// Corner rounding.
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

// Standard component dimensions.
export const sizes = {
  touch: 48,
  control: 52,
  // Pushed screens: back button and title (ScreenHeader).
  header: 56,
  // Tab screens: large title, no back button.
  headerLarge: 64,
  tabBar: 72,
  thumbnail: 72,
} as const;

// Icon sizes for use in buttons, badges, etc.
export const iconSizes = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
} as const;
