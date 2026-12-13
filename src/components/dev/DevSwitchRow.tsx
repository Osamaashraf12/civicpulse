import { StyleSheet, Switch, Text, View } from "react-native";

import { colors, sizes, spacing, typography } from "@/theme";

type DevSwitchRowProps = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export function DevSwitchRow({ label, value, onChange }: DevSwitchRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>

      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.surface}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.touch,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  label: {
    ...typography.bodyMedium,
    flex: 1,
    color: colors.text,
  },
});
