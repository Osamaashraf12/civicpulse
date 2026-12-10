import { useState, type ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Button } from "@/components/ui/Button";
import { Icon, iconNames } from "@/components/ui/Icon";
import { StateView } from "@/components/ui/StateView";

import { ComplaintCard } from "@/components/complaint/ComplaintCard";
import { ComplaintCardSkeleton } from "@/components/complaint/ComplaintCardSkeleton";
import { StatusBadge } from "@/components/complaint/StatusBadge";

import type { ComplaintStatus } from "@/domain/complaint";
import { statusConfig } from "@/domain/statusConfig";

import { mockSettings } from "@/api/mock/settings";
import { useComplaints } from "@/hooks/complaints";

import {
  colors,
  iconSizes,
  spacing,
  typography,
} from "@/theme";

const allStatuses = Object.keys(statusConfig) as ComplaintStatus[];

const SAMPLE_STATE_HEIGHT = 360;
const ICON_CELL_WIDTH = 72;

type SectionProps = {
  title: string;
  children: ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function HomeScreen() {
  const [shouldFail, setShouldFail] = useState(
    mockSettings.shouldFail,
  );

  const {
    data,
    isPending,
    isError,
    refetch,
  } = useComplaints();

  const complaints = data ?? [];
  const firstComplaint = complaints[0];

  const toggleFailure = () => {
    const next = !shouldFail;

    mockSettings.shouldFail = next;
    setShouldFail(next);

    void refetch();
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      {/* 1. Title */}
      <Text style={styles.title}>
        Component gallery
      </Text>

      {/* 2. Mock API */}
      <Section title="Mock API">
        <View style={styles.mockApiRow}>
          <Text style={styles.body}>
            Mock failure: {shouldFail ? "ON" : "OFF"}
          </Text>

          <Button
            label="Toggle failure"
            variant="secondary"
            onPress={toggleFailure}
          />
        </View>
      </Section>

      {/* 3. Complaints (live) */}
      <Section title="Complaints (live)">
        {isPending ? (
          <View style={styles.stateViewSample}>
            <StateView kind="loading" />
          </View>
        ) : isError ? (
          <View style={styles.stateViewSample}>
            <StateView
              kind="error"
              title="Could not load"
              message="We could not load your complaints. Check your connection and try again."
              onRetry={() => {
                void refetch();
              }}
            />
          </View>
        ) : (
          <View style={styles.complaintList}>
            {complaints.map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onPress={() => {}}
              />
            ))}

            {firstComplaint !== undefined ? (
              <>
                <Text style={styles.photoFailureLabel}>
                  Photo fails to load
                </Text>

                <ComplaintCard
                  complaint={{
                    ...firstComplaint,
                    photos: [
                      "https://invalid.invalid/x.jpg",
                    ],
                  }}
                  onPress={() => {}}
                />
              </>
            ) : null}
          </View>
        )}
      </Section>

      {/* 4. Status badges */}
      <Section title="Status badges (11)">
        <View style={styles.badgeRow}>
          {allStatuses.map((status) => (
            <StatusBadge
              key={status}
              status={status}
            />
          ))}
        </View>
      </Section>

      {/* 5. Skeleton cards */}
      <Section title="Skeleton cards">
        <View style={styles.complaintList}>
          <ComplaintCardSkeleton />

          <ComplaintCardSkeleton
            lineWidth="54%"
            badgeWidth={128}
          />

          <ComplaintCardSkeleton
            lineWidth="76%"
            badgeWidth={96}
          />
        </View>
      </Section>

      {/* 6. Buttons */}
      <Section title="Buttons">
        <View style={styles.buttonList}>
          <Button
            label="Primary"
            onPress={() => {}}
          />

          <Button
            label="Primary with plus"
            icon="plus"
            onPress={() => {}}
          />

          <Button
            label="Secondary"
            variant="secondary"
            onPress={() => {}}
          />

          <Button
            label="Secondary with reopen"
            variant="secondary"
            icon="reopen"
            onPress={() => {}}
          />

          <Button
            label="Sending…"
            loading
            onPress={() => {}}
          />

          <Button
            label="Disabled"
            disabled
            onPress={() => {}}
          />
        </View>
      </Section>

      {/* 7. Empty state */}
      <Section title="Empty state">
        <View style={styles.stateViewSample}>
          <StateView
            kind="empty"
            title="No complaints yet"
            message="Report a problem in your compound and follow it here."
            action={{
              label: "New complaint",
              icon: "plus",
              onPress: () => {},
            }}
          />
        </View>
      </Section>

      {/* 8. Icons */}
      <Section title="Icons">
        <View style={styles.iconGrid}>
          {iconNames.map((name) => (
            <View
              key={name}
              style={styles.iconCell}
            >
              <Icon
                name={name}
                size={iconSizes.lg}
                color={colors.text}
                spin={name === "spinner"}
              />

              <Text style={styles.iconLabel}>
                {name}
              </Text>
            </View>
          ))}
        </View>
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.xxl,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  body: {
    ...typography.body,
    color: colors.text,
  },
  mockApiRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  stateViewSample: {
    height: SAMPLE_STATE_HEIGHT,
  },
  complaintList: {
    gap: spacing.md,
  },
  photoFailureLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.md,
  },
  buttonList: {
    gap: spacing.md,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  iconCell: {
    width: ICON_CELL_WIDTH,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.sm,
  },
  iconLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
  },
});