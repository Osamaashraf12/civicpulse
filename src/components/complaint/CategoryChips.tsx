import { Pressable, StyleSheet, Text, View } from "react-native";

import { categoryLabels, complaintCategories } from "@/domain/categoryConfig";
import type { ComplaintCategory } from "@/domain/complaint";
import { colors, opacity, radius, sizes, spacing, typography } from "@/theme";

type CategoryChipsProps = {
  value: ComplaintCategory;
  onChange: (category: ComplaintCategory) => void;
  disabled?: boolean | undefined;
};

const BORDER_WIDTH = 1.5;

// Single choice. The chips wrap to the next line.
export function CategoryChips({
  value,
  onChange,
  disabled = false,
}: CategoryChipsProps) {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel="Category"
      style={styles.row}
    >
      {complaintCategories.map((category) => {
        const selected = category === value;

        return (
          <Pressable
            key={category}
            accessibilityRole="radio"
            accessibilityLabel={categoryLabels[category]}
            accessibilityState={{ selected, checked: selected, disabled }}
            disabled={disabled}
            onPress={() => onChange(category)}
            style={({ pressed }) => [
              styles.chip,
              selected && styles.chipSelected,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {categoryLabels[category]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  chip: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: BORDER_WIDTH,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryTint,
  },

  label: {
    ...typography.badge,
    color: colors.text,
  },

  labelSelected: {
    color: colors.primary,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
