import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/theme";

type FieldLabelProps = {
  label: string;
  // Small grey text on the right, for example "Required".
  hint?: string | undefined;
  // Replaces the hint, for example a "Change" link.
  action?: ReactNode;
};

export function FieldLabel({ label, hint, action }: FieldLabelProps) {
  const hasAction = action !== undefined && action !== null;

  return (
    <View
      style={[styles.row, hasAction && styles.rowCentered]}
    >
      <Text style={styles.label}>{label}</Text>

      {hasAction ? (
        action
      ) : hint !== undefined ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: spacing.sm,
  },

  rowCentered: {
    alignItems: "center",
  },

  label: {
    ...typography.label,
    color: colors.text,
  },

  hint: {
    ...typography.caption,
    color: colors.textMuted,
  },
});