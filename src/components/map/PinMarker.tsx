import Svg, { Circle, Path } from "react-native-svg";

import { colors } from "@/theme";

// The tip of the pin sits at 95% of its height.
export const PIN_TIP_RATIO = 0.95;

type PinMarkerProps = {
  size: number;
};

// Filled map pin from the designs (not a stroke icon).
export function PinMarker({ size }: PinMarkerProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Path
        d="M12 23s7-6.6 7-12.2A7 7 0 1 0 5 10.8C5 16.4 12 23 12 23z"
        fill={colors.primary}
        stroke={colors.surface}
        strokeWidth={1.5}
      />
      <Circle cx="12" cy="10.5" r="2.8" fill={colors.surface} />
    </Svg>
  );
}