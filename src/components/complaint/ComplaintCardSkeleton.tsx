import {
  StyleSheet,
  View,
  type DimensionValue,
} from "react-native";

import { Skeleton } from "@/components/ui/Skeleton";
import {
  colors,
  radius,
  sizes,
  spacing,
} from "@/theme";

type ComplaintCardSkeletonProps = {
  lineWidth?: DimensionValue;
  badgeWidth?: number;
};

const BORDER_WIDTH = 1;
const TEXT_GAP = 6;
const SKELETON_TOP_PADDING = 3;

export function ComplaintCardSkeleton({
  lineWidth = "68%",
  badgeWidth = 112,
}: ComplaintCardSkeletonProps) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.card}
    >
      <Skeleton
        width={sizes.thumbnail}
        height={sizes.thumbnail}
        radius={radius.sm}
      />

      <View style={styles.content}>
        <View style={styles.lines}>
          <Skeleton width="100%" height={14} />
          <Skeleton width={lineWidth} height={14} />
        </View>

        <View style={styles.metaRow}>
          <Skeleton
            width={badgeWidth}
            height={28}
            radius={radius.pill}
          />

          <Skeleton width={34} height={12} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: BORDER_WIDTH,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: "row",
    gap: spacing.md,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    gap: TEXT_GAP,
  },
  lines: {
    gap: spacing.sm,
    paddingTop: SKELETON_TOP_PADDING,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
});
