import { LinearGradient } from "expo-linear-gradient";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { colors, glass, radius, spacing, typography } from "@/theme";

type ConfirmSolvedDialogProps = {
  visible: boolean;
  sending: boolean;
  failed: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const BORDER_WIDTH = 1;

export function ConfirmSolvedDialog({
  visible,
  sending,
  failed,
  onConfirm,
  onCancel,
}: ConfirmSolvedDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={() => {
        if (!sending) {
          onCancel();
        }
      }}
    >
      <View accessibilityViewIsModal style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          accessibilityState={{ disabled: sending }}
          disabled={sending}
          onPress={onCancel}
          style={styles.scrim}
        />

        <LinearGradient colors={glass.gradient} style={styles.dialog}>
          <Text accessibilityRole="header" style={styles.title}>
            Is the problem fixed?
          </Text>

          <Text style={styles.message}>
            If you confirm, this complaint will be closed. You will not be
            able to reopen it.
          </Text>

          {failed ? (
            <Banner
              kind="error"
              message="Could not confirm. Check your connection and try again."
            />
          ) : null}

          <View style={styles.confirm}>
            <Button
              label={sending ? "Confirming…" : "Confirm solved"}
              loading={sending}
              onPress={onConfirm}
            />
          </View>

          <Button
            label="Cancel"
            variant="secondary"
            disabled={sending}
            onPress={onCancel}
          />
        </LinearGradient>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },

  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.scrim,
  },

  dialog: {
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: BORDER_WIDTH,
    borderColor: glass.border,
  },

  title: {
    ...typography.heading,
    color: colors.text,
  },

  message: {
    ...typography.body,
    color: colors.textSecondary,
  },

  confirm: {
    marginTop: spacing.xs,
  },
});
