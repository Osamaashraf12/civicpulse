import { useRouter } from "expo-router";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DevControls } from "@/components/dev/DevControls";
import {
  NotificationRow,
  NotificationRowSkeleton,
} from "@/components/notification/NotificationRow";
import { NotificationsEmpty } from "@/components/notification/NotificationsEmpty";
import { Banner } from "@/components/ui/Banner";
import { StateView } from "@/components/ui/StateView";
import { TabHeader } from "@/components/ui/TabHeader";

import { useNotifications } from "@/hooks/notifications";
import { usePullRefresh, useRefreshOnFocus } from "@/hooks/refresh";

import { colors, spacing } from "@/theme";

const ROW_GAP = 10;

const SKELETON_ROWS = [
  { title: "62%", message: "80%", time: "34%" },
  { title: "55%", message: "72%", time: "30%" },
  { title: "68%", message: "64%", time: "36%" },
  { title: "58%", message: "76%", time: "32%" },
  { title: "64%", message: "70%", time: "34%" },
] as const;

export default function NotificationsScreen() {
  const router = useRouter();
  const { data, isPending, isRefetchError, refetch } = useNotifications();
  const { isPulling, onPull } = usePullRefresh(refetch);

  useRefreshOnFocus(refetch);

  function openComplaint(id: string): void {
    router.push({
      pathname: "/complaint/[id]",
      params: { id },
    });
  }

  function renderContent() {
    if (isPending) {
      return (
        <View aria-busy={true} style={styles.listContent}>
          {SKELETON_ROWS.map((widths, index) => (
            <NotificationRowSkeleton key={index} widths={widths} />
          ))}
        </View>
      );
    }

    if (data === undefined) {
      return (
        <StateView
          kind="error"
          title="Could not load"
          message="We could not load your notifications. Check your connection and try again."
          onRetry={() => {
            void refetch();
          }}
        />
      );
    }

    if (data.length === 0) {
      return (
        <NotificationsEmpty
          onOpenComplaints={() => router.navigate("/")}
        />
      );
    }

    return (
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NotificationRow
            notification={item}
            onPress={() => openComplaint(item.complaintId)}
          />
        )}
        style={styles.content}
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
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <TabHeader title="Notifications" />

      {__DEV__ ? <DevControls /> : null}

      {isRefetchError ? (
        <View style={styles.banner}>
          <Banner
            kind="warning"
            message="Could not refresh. Showing the last notifications we loaded."
            action={{
              label: "Try again",
              onPress: () => {
                void refetch();
              },
            }}
          />
        </View>
      ) : null}

      <View style={styles.content}>{renderContent()}</View>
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

  listContent: {
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    gap: ROW_GAP,
  },
});
