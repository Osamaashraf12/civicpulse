import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  useCallback,
  useRef,
  useState,
} from "react";

import {
  useFocusEffect,
  useRouter,
} from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

import { DevControls } from "@/components/dev/DevControls";
import { ActionBar } from "@/components/ui/ActionBar";
import { Button } from "@/components/ui/Button";
import { StateView } from "@/components/ui/StateView";

import { ComplaintCard } from "@/components/complaint/ComplaintCard";
import { ComplaintCardSkeleton } from "@/components/complaint/ComplaintCardSkeleton";

import { useComplaints } from "@/hooks/complaints";

import {
  colors,
  spacing,
  typography,
} from "@/theme";

const HEADER_HEIGHT = 64;

const SKELETON_ROWS = [
  { lineWidth: "68%", badgeWidth: 112 },
  { lineWidth: "54%", badgeWidth: 128 },
  { lineWidth: "76%", badgeWidth: 96 },
  { lineWidth: "60%", badgeWidth: 120 },
  { lineWidth: "72%", badgeWidth: 108 },
] as const;

export default function MyComplaintsScreen() {
  const router = useRouter();

  const {
    data,
    isPending,
    refetch,
  } = useComplaints();

  // Controls the pull-to-refresh spinner.
  const [isPulling, setIsPulling] = useState(false);

  // Remembers whether the screen has received its first focus.
  const isFirstFocus = useRef(true);

  async function handlePullRefresh(): Promise<void> {
    setIsPulling(true);

    try {
      await refetch();
    } finally {
      setIsPulling(false);
    }
  }

  // Refresh when returning to this screen.
  useFocusEffect(
    useCallback(() => {
      // Skip the initial focus when the screen first opens.
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }

      void refetch();
    }, [refetch])
  );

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
          style={[
            styles.listContent,
            styles.skeletonContainer,
          ]}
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
            onRefresh={handlePullRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          My complaints
        </Text>
      </View>

      {/* Development controls */}
      {__DEV__ ? <DevControls /> : null}

      {/* Main content */}
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* Bottom action bar */}
      {isPending || (
        data !== undefined && data.length > 0
      ) ? (
        <ActionBar>
          <Button
            label="New complaint"
            icon="plus"
            onPress={openNewComplaint}
          />
        </ActionBar>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    height: HEADER_HEIGHT,
    padding: spacing.sm,
    paddingLeft: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    ...typography.title,
    color: colors.text,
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