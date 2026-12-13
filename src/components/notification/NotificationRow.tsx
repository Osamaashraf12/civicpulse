import { Pressable, StyleSheet, Text, View } from "react-native";

import { getStatusColors } from "@/components/complaint/statusColors";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import type { ComplaintStatus } from "@/domain/complaint";
import type { Notification } from "@/domain/notification";
import { statusConfig } from "@/domain/statusConfig";
import {
  colors,
  iconSizes,
  opacity,
  radius,
  spacing,
  typography,
} from "@/theme";
import { formatNotificationTime } from "@/utils/formatDate";

const BUBBLE_SIZE = 40;
const ROW_MIN_HEIGHT = 72;
const ROW_PADDING = 14;
const TEXT_LINE_HEIGHT = 22;
const TEXT_GAP = 2;

const STATUS_ICONS: Record<ComplaintStatus, IconName> = {
  submitted: "info",
  ai_processing: "spinner",
  blocked: "blocked",
  under_review: "search",
  need_more_information: "helpCircle",
  approved: "checkCircle",
  under_resolution: "info",
  resolved: "checkCircle",
  closed: "lock",
  rejected: "xCircle",
  reopened: "reopen",
};

type NotificationRowProps = {
  notification: Notification;
  onPress: () => void;
};

export function NotificationRow({
  notification,
  onPress,
}: NotificationRowProps) {
  const { title, message, status, sentAt } = notification;
  const { bg, fg } = getStatusColors(statusConfig[status].colorSet);
  const time = formatNotificationTime(sentAt);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${message} ${time}`}
      accessibilityHint="Opens the complaint"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.bubble, { backgroundColor: bg }]}>
        <Icon name={STATUS_ICONS[status]} color={fg} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>

      <View style={styles.chevron}>
        <Icon
          name="chevronRight"
          size={iconSizes.sm}
          color={colors.textMuted}
        />
      </View>
    </Pressable>
  );
}

type NotificationRowSkeletonProps = {
  // Widths of the title, message and date lines.
  widths: {
    title: `${number}%`;
    message: `${number}%`;
    time: `${number}%`;
  };
};

export function NotificationRowSkeleton({
  widths,
}: NotificationRowSkeletonProps) {
  return (
    <View style={styles.row}>
      <Skeleton
        width={BUBBLE_SIZE}
        height={BUBBLE_SIZE}
        radius={radius.pill}
      />
      <View style={styles.skeletonBody}>
        <Skeleton width={widths.title} height={14} />
        <Skeleton width="100%" height={14} />
        <Skeleton width={widths.message} height={14} />
        <Skeleton width={widths.time} height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    minHeight: ROW_MIN_HEIGHT,
    padding: ROW_PADDING,
    paddingRight: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  pressed: {
    opacity: opacity.pressed,
  },

  bubble: {
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },

  body: {
    flex: 1,
    gap: TEXT_GAP,
  },

  skeletonBody: {
    flex: 1,
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },

  title: {
    ...typography.label,
    lineHeight: TEXT_LINE_HEIGHT,
    color: colors.text,
  },

  message: {
    ...typography.body,
    lineHeight: TEXT_LINE_HEIGHT,
    color: colors.textSecondary,
  },

  time: {
    ...typography.caption,
    color: colors.textMuted,
  },

  chevron: {
    alignSelf: "center",
  },
});
