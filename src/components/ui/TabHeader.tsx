import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, sizes, spacing, typography } from "@/theme";

type TabHeaderProps = {
  title: string;
  // A button on the right.
  action?: ReactNode;
};

// Header of the tab screens. Pushed screens use ScreenHeader.
export function TabHeader({ title, action }: TabHeaderProps) {
  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: sizes.headerLarge,
    paddingVertical: spacing.sm,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    ...typography.title,
    color: colors.text,
  },
});
