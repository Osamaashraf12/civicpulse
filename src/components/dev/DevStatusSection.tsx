import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useQueryClient } from "@tanstack/react-query";

import {
  listDevComplaints,
  setComplaintStatus,
  STOP_POLLING_STATUS,
  stopChecking,
} from "@/api/mock/mockDev";
import { DevChip } from "@/components/dev/DevChip";
import { Button } from "@/components/ui/Button";
import type { ComplaintStatus } from "@/domain/complaint";
import { statusConfig } from "@/domain/statusConfig";
import { complaintKeys } from "@/hooks/complaints";
import { notificationKeys } from "@/hooks/notifications";
import { colors, radius, sizes, spacing, typography } from "@/theme";

const STATUSES = Object.keys(statusConfig) as ComplaintStatus[];

export function DevStatusSection() {
  const queryClient = useQueryClient();

  const [items, setItems] = useState(() => listDevComplaints());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [note, setNote] = useState("");

  // The screens show the change right away, not at the next poll.
  function showChange(): void {
    setItems(listDevComplaints());
    void queryClient.invalidateQueries({ queryKey: complaintKeys.all });
    void queryClient.invalidateQueries({ queryKey: notificationKeys.all });
  }

  function applyStatus(status: ComplaintStatus): void {
    if (selectedId === null) {
      return;
    }

    const changed = setComplaintStatus(selectedId, status);

    setNote(
      changed
        ? `${selectedId} is now ${statusConfig[status].label}.`
        : `${selectedId} was not found.`
    );
    showChange();
  }

  function stopPolling(): void {
    const moved = stopChecking();

    setNote(
      moved === 0
        ? "Nothing was being checked."
        : `Moved ${moved} complaint${moved === 1 ? "" : "s"} to ${
            statusConfig[STOP_POLLING_STATUS].label
          }.`
    );
    showChange();
  }

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.title}>
        Complaint status
      </Text>

      <Button
        label="Stop polling"
        variant="secondary"
        onPress={stopPolling}
      />

      <Text style={styles.caption}>
        Moves every Submitted and AI Processing complaint to{" "}
        {statusConfig[STOP_POLLING_STATUS].label}.
      </Text>

      <Text style={styles.caption}>Pick a complaint, then a status.</Text>

      {items.map((item) => {
        const isSelected = item.id === selectedId;
        const label = statusConfig[item.status].label;

        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={`${item.id}, ${label}, ${item.ownerName}`}
            accessibilityState={{ selected: isSelected }}
            onPress={() => setSelectedId(item.id)}
            style={[styles.row, isSelected && styles.rowSelected]}
          >
            <Text style={styles.rowTitle}>
              {item.id} · {label}
            </Text>

            <Text numberOfLines={1} style={styles.rowText}>
              {item.ownerName} · {item.description}
            </Text>
          </Pressable>
        );
      })}

      <Text style={styles.caption}>
        {selectedId === null
          ? "No complaint picked."
          : `Set the status of ${selectedId}:`}
      </Text>

      <View style={styles.chips}>
        {STATUSES.map((status) => (
          <DevChip
            key={status}
            label={statusConfig[status].label}
            disabled={selectedId === null}
            onPress={() => applyStatus(status)}
          />
        ))}
      </View>

      {note.length > 0 ? (
        <Text accessibilityLiveRegion="polite" style={styles.note}>
          {note}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },

  title: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  caption: {
    ...typography.caption,
    color: colors.textMuted,
  },

  note: {
    ...typography.bodyMedium,
    color: colors.primary,
  },

  row: {
    minHeight: sizes.touch,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  rowSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryTint,
  },

  rowTitle: {
    ...typography.label,
    color: colors.text,
  },

  rowText: {
    ...typography.caption,
    color: colors.textMuted,
  },

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
