import { StyleSheet, Text, View } from "react-native";

import type { ComplaintStatus } from "@/domain/complaint";
import { statusConfig } from "@/domain/statusConfig";

import {
    iconSizes,
    radius,
    spacing,
    typography,
} from "@/theme";

import { getStatusColors } from "@/components/complaint/statusColors";
import { Icon, type IconName } from "@/components/ui/Icon";

const BADGE_HEIGHT = 28;
const BADGE_PADDING_HORIZONTAL = 10;
const BADGE_ICON_GAP = 6;

// Map statuses to their icons.
// Some statuses intentionally have no icon.
const statusIcon: Partial<Record<ComplaintStatus, IconName>> = {
  ai_processing: "spinner",
  under_review: "search",
  need_more_information: "helpCircle",
  resolved: "checkCircle",
  rejected: "xCircle",
  blocked: "blocked",
  closed: "lock",
  reopened: "reopen",
};

type StatusBadgeProps = {
  status: ComplaintStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, colorSet } = statusConfig[status];

  const { bg, fg } = getStatusColors(colorSet);

  const iconName = statusIcon[status];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: bg,
          paddingLeft:
            iconName !== undefined
              ? spacing.sm
              : BADGE_PADDING_HORIZONTAL,
        },
      ]}
    >
      {iconName !== undefined ? (
        <Icon
          name={iconName}
          size={iconSizes.xs}
          color={fg}
          spin={iconName === "spinner"}
        />
      ) : null}

      <Text numberOfLines={1} style={[styles.label, { color: fg }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: BADGE_HEIGHT,
    borderRadius: radius.pill,
    paddingHorizontal: BADGE_PADDING_HORIZONTAL,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: BADGE_ICON_GAP,
  },

  label: {
    ...typography.badge,
  },
});