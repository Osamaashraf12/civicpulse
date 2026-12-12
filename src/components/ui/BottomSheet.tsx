import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/ui/Icon";
import {
  colors,
  glass,
  iconSizes,
  opacity,
  radius,
  sizes,
  spacing,
  typography,
} from "@/theme";

type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  // Blocks the close button, the scrim and Android Back, e.g. while sending.
  closeDisabled?: boolean | undefined;
  // Space between the parts of the sheet.
  gap?: number | undefined;
  children: ReactNode;
};

const HANDLE_WIDTH = 40;
const HANDLE_HEIGHT = 5;
const MIN_BOTTOM_PADDING = 28;
const BORDER_WIDTH = 1;

export function BottomSheet({
  visible,
  title,
  onClose,
  closeDisabled = false,
  gap = spacing.sm,
  children,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={() => {
        if (!closeDisabled) {
          onClose();
        }
      }}
    >
      <KeyboardAvoidingView
        accessibilityViewIsModal
        behavior="padding"
        style={styles.root}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          accessibilityState={{ disabled: closeDisabled }}
          disabled={closeDisabled}
          onPress={onClose}
          style={styles.scrim}
        />

        <LinearGradient
          colors={glass.gradient}
          style={[
            styles.sheet,
            {
              gap,
              paddingBottom: Math.max(insets.bottom, MIN_BOTTOM_PADDING),
            },
          ]}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>
              {title}
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              accessibilityState={{ disabled: closeDisabled }}
              disabled={closeDisabled}
              onPress={onClose}
              style={({ pressed }) => [
                styles.close,
                closeDisabled && styles.dimmed,
                pressed && styles.pressed,
              ]}
            >
              <Icon name="close" size={iconSizes.md} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={styles.scroll}
            contentContainerStyle={{ gap }}
          >
            {children}
          </ScrollView>
        </LinearGradient>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },

  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.scrim,
  },

  sheet: {
    flexShrink: 1,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: BORDER_WIDTH,
    borderBottomWidth: 0,
    borderColor: glass.border,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    overflow: "hidden",
  },

  handle: {
    width: HANDLE_WIDTH,
    height: HANDLE_HEIGHT,
    borderRadius: HANDLE_HEIGHT / 2,
    backgroundColor: glass.handle,
    alignSelf: "center",
    marginBottom: spacing.sm,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  close: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: sizes.touch / 2,
    alignItems: "center",
    justifyContent: "center",
  },

  // Only scrolls when the keyboard leaves too little room.
  scroll: {
    flexGrow: 0,
  },

  dimmed: {
    opacity: opacity.dimmed,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
