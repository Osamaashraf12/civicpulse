import { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

import { colors } from "@/theme";

const TRACK_HEIGHT = 6;
// The bar is 40% of the track and travels until it has left on the right.
const BAR_RATIO = 0.4;
const END_RATIO = 2.6;
const LOOP_MS = 1600;

// Endless progress bar: the check has no known length.
export function CheckingBar() {
  const progress = useRef(new Animated.Value(0)).current;
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: LOOP_MS,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [progress]);

  const barWidth = width * BAR_RATIO;

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-barWidth, barWidth * END_RATIO],
  });

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Checking your complaint"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={styles.track}
    >
      <Animated.View
        style={[
          styles.bar,
          { width: barWidth, transform: [{ translateX }] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    alignSelf: "stretch",
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: colors.status.info.border,
    overflow: "hidden",
  },

  bar: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: colors.status.info.fg,
  },
});
