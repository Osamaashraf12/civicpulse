import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { DevSettingsSection } from "@/components/dev/DevSettingsSection";
import { DevStatusSection } from "@/components/dev/DevStatusSection";
import { Button } from "@/components/ui/Button";
import { USE_MOCK } from "@/config";
import { colors, radius, sizes, spacing, typography } from "@/theme";

const SHEET_MAX_HEIGHT = "85%";

// Shown only in development with the mock API. The sections mount when the
// sheet opens, so they always start from the current mock settings.
export function DevControls() {
  if (!__DEV__ || !USE_MOCK) {
    return null;
  }

  return <DevPanel />;
}

function DevPanel() {
  const [open, setOpen] = useState(false);

  function close(): void {
    setOpen(false);
  }

  return (
    <View style={styles.container}>
      <Button
        label="Dev tools"
        variant="secondary"
        onPress={() => setOpen(true)}
      />

      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={close}
      >
        <View style={styles.scrim}>
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>
                Dev tools
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close dev tools"
                onPress={close}
                style={styles.close}
              >
                <Text style={styles.closeLabel}>Close</Text>
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
              <DevSettingsSection onNavigate={close} />
              <DevStatusSection />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },

  scrim: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: colors.scrim,
  },

  sheet: {
    maxHeight: SHEET_MAX_HEIGHT,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.lg,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },

  title: {
    ...typography.heading,
    color: colors.text,
  },

  close: {
    minHeight: sizes.touch,
    minWidth: sizes.touch,
    alignItems: "center",
    justifyContent: "center",
  },

  closeLabel: {
    ...typography.label,
    color: colors.primary,
  },

  content: {
    gap: spacing.xxl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
