import { Pressable, StyleSheet } from "react-native";

import { Icon } from "@/components/ui/Icon";
import { colors, opacity, radius, sizes } from "@/theme";

const BORDER_WIDTH = 1.5;

type AccountButtonProps = {
  onPress: () => void;
};

export function AccountButton({ onPress }: AccountButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Account"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Icon name="user" color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radius.pill,
    borderWidth: BORDER_WIDTH,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
