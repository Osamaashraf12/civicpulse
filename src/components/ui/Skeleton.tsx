import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  View,
  type DimensionValue,
} from "react-native";

import { colors, durations } from "@/theme";

type SkeletonProps = {
  width: DimensionValue;
  height: number;
  radius?: number;
};

const DEFAULT_RADIUS = 6;

// A placeholder block. It has no content, so screen readers skip it.
export function Skeleton({
  width,
  height,
  radius = DEFAULT_RADIUS,
}: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const halfDuration = durations.shimmer / 2;

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: halfDuration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: halfDuration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacity]);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.base,
        {
          width,
          height,
          borderRadius: radius,
        },
      ]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          styles.highlight,
          { opacity },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.skeleton,
    overflow: "hidden",
  },
  highlight: {
    backgroundColor: colors.skeletonHighlight,
  },
});
