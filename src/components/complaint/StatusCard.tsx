import { StyleSheet, Text, View } from "react-native";

import { CheckingBar } from "@/components/complaint/CheckingBar";
import { StatusBadge } from "@/components/complaint/StatusBadge";
import { getStatusColors } from "@/components/complaint/statusColors";
import type { Complaint, ComplaintStatus } from "@/domain/complaint";
import { statusConfig } from "@/domain/statusConfig";
import { colors, radius, spacing, typography } from "@/theme";

type StatusCardProps = {
  complaint: Complaint;
};

// The designs tint the card for these only. The others are white.
const TINTED_STATUSES: ComplaintStatus[] = [
  "ai_processing",
  "need_more_information",
  "resolved",
  "reopened",
];

const BORDER_WIDTH = 1;
const HEADING_GAP = 2;

export function StatusCard({ complaint }: StatusCardProps) {
  const { status, statusReason, infoRequest } = complaint;
  const { colorSet, message, title } = statusConfig[status];
  const statusColors = getStatusColors(colorSet);

  const isTinted = TINTED_STATUSES.includes(status);
  const isChecking = status === "ai_processing";
  const question =
    status === "need_more_information" ? infoRequest?.message : undefined;
  const reason =
    status === "blocked" || status === "rejected"
      ? statusReason
      : undefined;

  return (
    <View
      aria-busy={isChecking}
      style={[
        styles.card,
        {
          backgroundColor: isTinted ? statusColors.card : colors.surface,
          borderColor: isTinted ? statusColors.border : colors.border,
        },
      ]}
    >
      <StatusBadge status={status} />

      {question !== undefined ? (
        // Here the status message is the heading above the question.
        <View
          style={[styles.block, { borderTopColor: statusColors.border }]}
        >
          <Text style={[styles.blockHeading, { color: statusColors.fg }]}>
            {message}
          </Text>
          <Text style={styles.question}>{question}</Text>
        </View>
      ) : (
        <View>
          {title !== undefined ? (
            <Text style={styles.title}>{title}</Text>
          ) : null}
          <Text style={styles.message}>{message}</Text>
        </View>
      )}

      {reason !== undefined ? (
        <View style={styles.block}>
          <Text style={[styles.blockHeading, styles.reasonHeading]}>
            Reason
          </Text>
          <Text style={styles.message}>{reason}</Text>
        </View>
      ) : null}

      {isChecking ? <CheckingBar /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "flex-start",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: BORDER_WIDTH,
  },

  title: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  message: {
    ...typography.body,
    color: colors.text,
  },

  block: {
    alignSelf: "stretch",
    gap: HEADING_GAP,
    paddingTop: spacing.md,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: colors.border,
  },

  blockHeading: {
    ...typography.badge,
  },

  reasonHeading: {
    color: colors.textMuted,
  },

  question: {
    ...typography.bodyMedium,
    color: colors.text,
  },
});
