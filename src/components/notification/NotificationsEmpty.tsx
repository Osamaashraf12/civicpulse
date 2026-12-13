import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import {
  colors,
  iconSizes,
  radius,
  spacing,
  typography,
} from "@/theme";

const RING_SIZE = 88;

type NotificationsEmptyProps = {
  onOpenComplaints: () => void;
};

export function NotificationsEmpty({
  onOpenComplaints,
}: NotificationsEmptyProps) {
  return (
    <View style={styles.container}>
      <View style={styles.ring}>
        <Icon name="bell" size={iconSizes.xl} color={colors.primary} />
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        No notifications yet
      </Text>
      <Text style={styles.message}>
        You will see updates about your complaints here.
      </Text>
      <View style={styles.action}>
        <Button
          variant="secondary"
          label="Go to My complaints"
          onPress={onOpenComplaints}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.xxxl,
    paddingBottom: spacing.xxxl,
  },

  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryTint,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
  },

  message: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
  },

  action: {
    alignSelf: "stretch",
    marginTop: spacing.md,
  },
});
