import { useState } from "react";
import {
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SvgXml } from "react-native-svg";

import {
  STARTUP_ART_HEIGHT,
  STARTUP_ART_WIDTH,
  startupArt,
} from "@/components/art/startupArt";
import { colors, typography } from "@/theme";

const TITLE_TOP = 392;

export default function StartupScreen() {
  const dimensions = useWindowDimensions();
  const [size, setSize] = useState({
    width: dimensions.width,
    height: dimensions.height,
  });

  // The art covers the screen, so the title moves and scales with it.
  const scale = Math.max(
    size.width / STARTUP_ART_WIDTH,
    size.height / STARTUP_ART_HEIGHT
  );
  const titleTop =
    (size.height - STARTUP_ART_HEIGHT * scale) / 2 + TITLE_TOP * scale;

  return (
    <View
      style={styles.screen}
      onLayout={(event) => setSize(event.nativeEvent.layout)}
    >
      <View
        style={StyleSheet.absoluteFill}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <SvgXml xml={startupArt} width={size.width} height={size.height} />
      </View>

      <Text
        accessibilityRole="header"
        style={[styles.name, { top: titleTop }]}
      >
        CivicPulse
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  name: {
    ...typography.display,
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    color: colors.text,
  },
});
