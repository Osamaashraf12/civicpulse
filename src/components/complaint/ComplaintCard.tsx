import { Image } from "expo-image";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { StatusBadge } from "@/components/complaint/StatusBadge";
import { Icon } from "@/components/ui/Icon";
import type { Complaint } from "@/domain/complaint";
import { statusConfig } from "@/domain/statusConfig";
import {
  colors,
  iconSizes,
  opacity,
  radius,
  sizes,
  spacing,
  typography,
} from "@/theme";
import { formatShortDate } from "@/utils/formatDate";

type ComplaintCardProps = {
  complaint: Complaint;
  onPress: () => void;
};

const TEXT_GAP = 6;
const BORDER_WIDTH = 1;

export function ComplaintCard({
  complaint,
  onPress,
}: ComplaintCardProps) {
  const [failed, setFailed] = useState(false);

  const photo = complaint.photos[0];
  const date = formatShortDate(complaint.createdAt);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${complaint.description}. ${
        statusConfig[complaint.status].label
      }. ${date}`}
      accessibilityHint="Opens the complaint"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.thumbnail}>
        <Icon
          name="image"
          size={iconSizes.lg}
          color={colors.textMuted}
        />

        {photo !== undefined && !failed ? (
          <Image
            source={{ uri: photo }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            onError={() => setFailed(true)}
          />
        ) : null}
      </View>

      <View style={styles.textColumn}>
        <Text
          numberOfLines={2}
          style={styles.description}
        >
          {complaint.description}
        </Text>

        <View style={styles.metaRow}>
          <StatusBadge status={complaint.status} />

          <Text style={styles.date}>{date}</Text>
        </View>
      </View>
    </Pressable>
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
  pressed: {
    opacity: opacity.pressed,
  },
  thumbnail: {
    width: sizes.thumbnail,
    height: sizes.thumbnail,
    borderRadius: radius.sm,
    overflow: "hidden",
    backgroundColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  textColumn: {
    flex: 1,
    justifyContent: "space-between",
    gap: TEXT_GAP,
  },
  description: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
