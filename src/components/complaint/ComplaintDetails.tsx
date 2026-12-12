import {
  useEffect,
  useRef,
  type ComponentRef,
  type ReactNode,
  type RefObject,
} from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { PhotoStrip } from "@/components/complaint/PhotoStrip";
import { StatusCard } from "@/components/complaint/StatusCard";
import { MapPreview } from "@/components/map/MapPreview";
import { Banner } from "@/components/ui/Banner";
import type { Complaint, ComplaintStatus } from "@/domain/complaint";
import { colors, spacing, typography } from "@/theme";
import { formatDateTime } from "@/utils/formatDate";

type ComplaintDetailsProps = {
  complaint: Complaint;
  // Success message after an action.
  notice?: string | null | undefined;
  // Given when the last refresh failed; it tries again.
  onRetryRefresh?: (() => void) | undefined;
  mapHeight?: number | undefined;
  busy?: boolean | undefined;
  scrollRef?: RefObject<ComponentRef<typeof ScrollView> | null> | undefined;
  // Report the visible and total heights, for scrolling to a field.
  onViewportHeight?: ((height: number) => void) | undefined;
  onContentHeight?: ((height: number) => void) | undefined;
  // Goes under the dates, for the reply form.
  children?: ReactNode;
};

// The designs space these screens more tightly, above two actions.
const COMPACT_STATUSES: ComplaintStatus[] = [
  "resolved",
  "closed",
  "reopened",
];

const MAP_HEIGHT = 140;
const MAP_HEIGHT_COMPACT = 120;
const GAP_COMPACT = 14;
const DATES_PADDING_COMPACT = 10;
const DATE_ROW_GAP = 2;
const BORDER_WIDTH = 1;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function DateRow({ label, iso }: { label: string; iso: string }) {
  return (
    <View accessible style={styles.dateRow}>
      <Text style={styles.dateLabel}>{label}</Text>
      <Text style={styles.dateValue}>{formatDateTime(iso)}</Text>
    </View>
  );
}

// Everything that scrolls on the details screen.
export function ComplaintDetails({
  complaint,
  notice = null,
  onRetryRefresh,
  mapHeight,
  busy = false,
  scrollRef,
  onViewportHeight,
  onContentHeight,
  children,
}: ComplaintDetailsProps) {
  const ownRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const ref = scrollRef ?? ownRef;
  const isCompact = COMPACT_STATUSES.includes(complaint.status);

  // The success message is at the top, so bring it into view.
  useEffect(() => {
    if (notice !== null) {
      ref.current?.scrollTo({ y: 0, animated: true });
    }
  }, [notice, ref]);

  return (
    <ScrollView
      ref={ref}
      aria-busy={busy}
      keyboardShouldPersistTaps="handled"
      onLayout={(event) =>
        onViewportHeight?.(event.nativeEvent.layout.height)
      }
      onContentSizeChange={(_width, height) => onContentHeight?.(height)}
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        isCompact && styles.contentCompact,
      ]}
    >
      {onRetryRefresh !== undefined ? (
        <Banner
          kind="warning"
          message="Could not refresh. Showing the last details we loaded."
          action={{ label: "Try again", onPress: onRetryRefresh }}
        />
      ) : null}

      {notice !== null ? (
        <Banner kind="success" message={notice} />
      ) : null}

      <StatusCard complaint={complaint} />

      <Section title="Description">
        <Text style={styles.description}>{complaint.description}</Text>
      </Section>

      <Section title="Photos">
        <PhotoStrip photos={complaint.photos} />
      </Section>

      <Section title="Location">
        <MapPreview
          readOnly
          location={complaint.location}
          height={
            mapHeight ?? (isCompact ? MAP_HEIGHT_COMPACT : MAP_HEIGHT)
          }
        />
      </Section>

      <View style={[styles.dates, isCompact && styles.datesCompact]}>
        <DateRow label="Created" iso={complaint.createdAt} />
        <DateRow label="Updated" iso={complaint.updatedAt} />
      </View>

      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },

  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },

  contentCompact: {
    gap: GAP_COMPACT,
  },

  section: {
    gap: spacing.sm,
  },

  heading: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  description: {
    ...typography.body,
    color: colors.text,
  },

  dates: {
    gap: DATE_ROW_GAP,
    paddingTop: spacing.md,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: colors.border,
  },

  datesCompact: {
    paddingTop: DATES_PADDING_COMPACT,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  dateLabel: {
    ...typography.body,
    color: colors.textMuted,
  },

  dateValue: {
    ...typography.body,
    color: colors.text,
  },
});
