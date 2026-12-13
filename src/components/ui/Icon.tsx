import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import Svg from "react-native-svg";

import { iconShapes } from "@/components/ui/iconShapes";
import { durations, iconSizes } from "@/theme";

const ICON_VIEWBOX = "0 0 24 24";
const ICON_STROKE_WIDTH = 1.75;

export type IconName = keyof typeof iconShapes;
export const iconNames = Object.keys(iconShapes) as IconName[];

type IconProps = {
  name: IconName;
  color: string;
  size?: number;
  spin?: boolean;
};

// Icons are decorative: the parent control carries the label.
export function Icon({
  name,
  color,
  size = iconSizes.md,
  spin = false,
}: IconProps) {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!spin) {
      return;
    }

    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: durations.spinner,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [spin, rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const svg = (
    <Svg
      width={size}
      height={size}
      viewBox={ICON_VIEWBOX}
      fill="none"
      stroke={color}
      strokeWidth={ICON_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {iconShapes[name]}
    </Svg>
  );

  if (spin) {
    return (
      <Animated.View style={{ transform: [{ rotate }] }}>{svg}</Animated.View>
    );
  }

  return svg;
}
