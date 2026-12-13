import { useLocalSearchParams, useRouter } from "expo-router";
import { KeyboardAvoidingView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ComplaintDetails } from "@/components/complaint/ComplaintDetails";
import { ReplyView } from "@/components/complaint/ReplyView";
import { ResolvedActions } from "@/components/complaint/ResolvedActions";
import { DevControls } from "@/components/dev/DevControls";
import { ActionBar } from "@/components/ui/ActionBar";
import { Button } from "@/components/ui/Button";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { StateView } from "@/components/ui/StateView";
import { isApiError } from "@/domain/errors";
import {
  useComplaint,
  useConfirmSolved,
  useReopen,
  useSendInfo,
} from "@/hooks/complaints";
import { colors, spacing } from "@/theme";
import { getResidentAction } from "@/utils/residentAction";

export default function ComplaintDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data, error, isPending, isRefetchError, refetch } =
    useComplaint(id);

  const sendInfo = useSendInfo();
  const confirmSolved = useConfirmSolved();
  const reopen = useReopen();

  // Stays until the person leaves the screen.
  const notice = sendInfo.isSuccess
    ? "Your reply was sent."
    : confirmSolved.isSuccess
      ? "Thank you. Your complaint is now closed."
      : reopen.isSuccess
        ? "Your reason was sent."
        : null;

  function retry(): void {
    void refetch();
  }

  function goBack(): void {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  function renderContent() {
    // Only missing data decides between loading, error and content,
    // so a background refresh never replaces what is on screen.
    if (isPending) {
      return <StateView kind="loading" />;
    }

    if (data === undefined) {
      if (isApiError(error) && error.kind === "not_found") {
        return (
          <StateView
            kind="empty"
            title="Complaint not found"
            message="It may have been removed, or the link is wrong."
            action={{
              label: "Back to My complaints",
              onPress: () => router.dismissTo("/"),
            }}
          />
        );
      }

      return (
        <StateView
          kind="error"
          title="Could not load this complaint"
          message="Check your connection and try again."
          onRetry={retry}
        />
      );
    }

    const action = getResidentAction(data.status);
    const onRetryRefresh = isRefetchError ? retry : undefined;

    if (action === "send_info") {
      return (
        <ReplyView
          complaint={data}
          onRetryRefresh={onRetryRefresh}
          sendInfo={sendInfo}
        />
      );
    }

    return (
      <>
        <ComplaintDetails
          complaint={data}
          notice={notice}
          onRetryRefresh={onRetryRefresh}
        />

        {action === "send_new_complaint" ? (
          <ActionBar>
            <Button
              label="Send a new complaint"
              onPress={() => router.push("/new-complaint")}
            />
          </ActionBar>
        ) : null}

        <ResolvedActions
          complaint={data}
          confirmSolved={confirmSolved}
          reopen={reopen}
        />
      </>
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <ScreenHeader
        title="Complaint details"
        onBack={goBack}
        backDisabled={sendInfo.isPending}
      />

      <SafeAreaView edges={["bottom"]} style={styles.body}>
        {__DEV__ ? (
          <View style={styles.devPanel}>
            <DevControls />
          </View>
        ) : null}

        {renderContent()}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  body: {
    flex: 1,
  },

  devPanel: {
    paddingTop: spacing.sm,
  },
});
