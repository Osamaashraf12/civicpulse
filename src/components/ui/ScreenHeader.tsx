import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/ui/Icon";
import {
    colors,
    iconSizes,
    opacity,
    sizes,
    spacing,
    typography,
} from "@/theme";

type ScreenHeaderProps = {
  title: string;
  onBack: () => void;
  backDisabled?: boolean | undefined;
};

const BORDER_WIDTH = 1;

// White bar with a back button. It also paints the status bar area.
export function ScreenHeader({
  title,
  onBack,
  backDisabled = false,
}: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          accessibilityState={{ disabled: backDisabled }}
          disabled={backDisabled}
          onPress={onBack}
          style={({ pressed }) => [
            styles.back,
            backDisabled && styles.dimmed,
            pressed && styles.pressed,
          ]}
        >
          <Icon
            name="arrowLeft"
            size={iconSizes.md}
            color={colors.text}
          />
        </Pressable>

        <Text
          accessibilityRole="header"
          numberOfLines={1}
          style={styles.title}
        >
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderBottomWidth: BORDER_WIDTH,
    borderBottomColor: colors.border,
  },

  bar: {
    height: sizes.header,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingLeft: spacing.xs,
    paddingRight: spacing.sm,
  },

  back: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: sizes.touch / 2,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    ...typography.sectionTitle,
    color: colors.text,
    flex: 1,
  },

  dimmed: {
    opacity: opacity.dimmed,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});