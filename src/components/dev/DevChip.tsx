import { Pressable, StyleSheet, Text } from "react-native";

import { colors, opacity, radius, sizes, spacing, typography } from "@/theme";

type DevChipProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  disabled?: boolean;
};

export function DevChip({
  label,
  onPress,
  selected = false,
  disabled = false,
}: DevChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryTint,
  },

  disabled: {
    opacity: opacity.dimmed,
  },

  pressed: {
    opacity: opacity.pressed,
  },

  label: {
    ...typography.bodyMedium,
    color: colors.text,
  },

  labelSelected: {
    color: colors.primary,
  },
});
