import { Pressable, StyleSheet, Text } from "react-native";

import {
    colors,
    iconSizes,
    radius,
    sizes,
    spacing,
    typography,
} from "@/theme";

import { Icon, type IconName } from "@/components/ui/Icon";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName | undefined;
  loading?: boolean;
  disabled?: boolean;
};

const PRESSED_OPACITY = 0.85;
const LOADING_OPACITY = 0.9;
const BORDER_WIDTH = 2;

function getButtonColors(variant: ButtonVariant, isGrey: boolean) {
  const bg = isGrey
    ? colors.disabledBg
    : variant === "secondary"
      ? colors.surface
      : colors.primary;

  const fg = isGrey
    ? colors.disabledText
    : variant === "secondary"
      ? colors.primary
      : colors.textOnPrimary;

  const borderColor =
    variant === "secondary" && !isGrey ? colors.primary : bg;

  return { bg, fg, borderColor };
}

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  loading = false,
  disabled = false,
}: ButtonProps) {
  // Loading takes priority over disabled styling.
  const isGrey = disabled && !loading;
  const { bg, fg, borderColor } = getButtonColors(variant, isGrey);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bg,
          borderColor,
        },
        pressed && styles.pressed,
        loading && styles.loading,
      ]}
    >
      {loading ? (
        <Icon
          name="spinner"
          size={iconSizes.sm}
          color={fg}
          spin
        />
      ) : icon !== undefined ? (
        <Icon name={icon} size={iconSizes.sm} color={fg} />
      ) : null}

      <Text
        style={[typography.label, { color: fg }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: sizes.control,
    borderRadius: radius.md,
    borderWidth: BORDER_WIDTH,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    alignSelf: "stretch",
  },

  pressed: {
    opacity: PRESSED_OPACITY,
  },

  loading: {
    opacity: LOADING_OPACITY,
  },
});