import { StyleSheet, Text, View } from "react-native";

import { Icon } from "@/components/ui/Icon";
import { colors, iconSizes, spacing, typography } from "@/theme";

type FieldErrorProps = {
  message: string;
};

const ICON_TOP_NUDGE = 2;

// Error text shown next to the problem.
export function FieldError({ message }: FieldErrorProps) {
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={styles.row}
    >
      <View style={styles.icon}>
        <Icon
          name="alertCircle"
          size={iconSizes.xs}
          color={colors.status.danger.fg}
        />
      </View>

      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.xs + 2,
  },

  icon: {
    marginTop: ICON_TOP_NUDGE,
  },

  text: {
    ...typography.bodyMedium,
    color: colors.status.danger.fg,
    flex: 1,
  },
});