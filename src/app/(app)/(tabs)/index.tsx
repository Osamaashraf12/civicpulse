import { useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { AccountButton } from "@/components/account/AccountButton";
import { AccountSheet } from "@/components/account/AccountSheet";
import { ComplaintCard } from "@/components/complaint/ComplaintCard";
import { ComplaintCardSkeleton } from "@/components/complaint/ComplaintCardSkeleton";
import { DevControls } from "@/components/dev/DevControls";
import { ActionBar } from "@/components/ui/ActionBar";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { StateView } from "@/components/ui/StateView";
import { TabHeader } from "@/components/ui/TabHeader";

import { useComplaints } from "@/hooks/complaints";
import { usePullRefresh, useRefreshOnFocus } from "@/hooks/refresh";

import { colors, spacing } from "@/theme";

const SKELETON_ROWS = [
  { lineWidth: "68%", badgeWidth: 112 },
  { lineWidth: "54%", badgeWidth: 128 },
  { lineWidth: "76%", badgeWidth: 96 },
  { lineWidth: "60%", badgeWidth: 120 },
  { lineWidth: "72%", badgeWidth: 108 },
] as const;

export default function MyComplaintsScreen() {
  const router = useRouter();
  const { data, isPending, isRefetchError, refetch } = useComplaints();
  const { isPulling, onPull } = usePullRefresh(refetch);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useRefreshOnFocus(refetch);

  function openNewComplaint(): void {
    router.push("/new-complaint");
  }

  function openComplaint(id: string): void {
    router.push({
      pathname: "/complaint/[id]",
      params: { id },
    });
  }

  function renderContent() {
    // 1. Initial loading state.
    if (isPending) {
      return (
        <View
          aria-busy={true}
          style={[styles.listContent, styles.skeletonContainer]}
        >
          {SKELETON_ROWS.map((row, index) => (
            <ComplaintCardSkeleton
              key={index}
              lineWidth={row.lineWidth}
              badgeWidth={row.badgeWidth}
            />
          ))}
        </View>
      );
    }

    // 2. Error state.
    if (data === undefined) {
      return (
        <StateView
          kind="error"
          title="Could not load"
          message="We could not load your complaints. Check your connection and try again."
          onRetry={() => {
            void refetch();
          }}
        />
      );
    }

    // 3. Empty state.
    if (data.length === 0) {
      return (
        <StateView
          kind="empty"
          title="No complaints yet"
          message="Report a problem in your compound and follow it here."
          action={{
            label: "New complaint",
            icon: "plus",
            onPress: openNewComplaint,
          }}
        />
      );
    }

    // 4. List state.
    return (
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ComplaintCard
            complaint={item}
            onPress={() => openComplaint(item.id)}
          />
        )}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isPulling}
            onRefresh={onPull}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    );
  }

  return (
    // The tab bar handles the bottom inset.
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <TabHeader
        title="My complaints"
        action={<AccountButton onPress={() => setIsAccountOpen(true)} />}
      />

      {/* Development controls */}
      {__DEV__ ? <DevControls /> : null}

      {isRefetchError ? (
        <View style={styles.banner}>
          <Banner
            kind="warning"
            message="Could not refresh. Showing the last list we loaded."
            action={{
              label: "Try again",
              onPress: () => {
                void refetch();
              },
            }}
          />
        </View>
      ) : null}

      {/* Main content */}
      <View style={styles.content}>{renderContent()}</View>

      {/* Bottom action bar */}
      {isPending || (data !== undefined && data.length > 0) ? (
        <ActionBar>
          <Button
            label="New complaint"
            icon="plus"
            onPress={openNewComplaint}
          />
        </ActionBar>
      ) : null}

      <AccountSheet
        visible={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  banner: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },

  content: {
    flex: 1,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingTop: spacing.xs,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },

  skeletonContainer: {
    flex: 1,
  },
});
