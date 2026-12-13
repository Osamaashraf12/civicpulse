import { StyleSheet, Text, View } from "react-native";

import { Banner } from "@/components/ui/Banner";
import { Icon } from "@/components/ui/Icon";
import { isApiError } from "@/domain/errors";
import { colors, radius, spacing, typography } from "@/theme";

type AuthErrorProps = {
  error: unknown;
};

// An error that belongs to the whole form, not to one field.
export function AuthError({ error }: AuthErrorProps) {
  if (isApiError(error) && error.kind === "network") {
    // Banner has no icon option, so the offline one is drawn here.
    return (
      <View
        accessible
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={styles.offline}
      >
        <Icon name="wifiOff" color={colors.status.danger.fg} />
        <Text style={styles.offlineText}>{error.message}</Text>
      </View>
    );
  }

  return (
    <Banner
      kind="error"
      message={
        isApiError(error)
          ? error.message
          : "Something went wrong. Please try again."
      }
    />
  );
}

const styles = StyleSheet.create({
  offline: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.status.danger.border,
    backgroundColor: colors.status.danger.bg,
  },

  offlineText: {
    ...typography.body,
    flex: 1,
    color: colors.status.danger.fg,
  },
});
