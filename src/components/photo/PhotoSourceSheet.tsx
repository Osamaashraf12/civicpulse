import { LinearGradient } from "expo-linear-gradient";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
    colors,
    iconSizes,
    opacity,
    radius,
    sizes,
    spacing,
    typography,
} from "@/theme";

type PhotoSourceSheetProps = {
  visible: boolean;
  onTakePhoto: () => void;
  onChooseGallery: () => void;
  onClose: () => void;
};

// Translucent white gradient. There is no blur: expo-blur is not installed.
const SHEET_GRADIENT = [
  "rgba(255, 255, 255, 0.96)",
  "rgba(255, 255, 255, 0.92)",
] as const;
const SHEET_BORDER = "rgba(15, 110, 110, 0.22)";
const SHEET_HANDLE = "rgba(15, 110, 110, 0.28)";
const ROW_DIVIDER = "rgba(15, 110, 110, 0.16)";
const ROW_ICON_BG = "rgba(15, 110, 110, 0.10)";

const ROW_HEIGHT = 64;
const ROW_ICON_SIZE = 40;
const HANDLE_WIDTH = 40;
const HANDLE_HEIGHT = 5;
const MIN_BOTTOM_PADDING = 28;

type SheetRowProps = {
  icon: IconName;
  label: string;
  onPress: () => void;
  isLast?: boolean;
};

function SheetRow({ icon, label, onPress, isLast = false }: SheetRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !isLast && styles.rowDivider,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.rowIcon}>
        <Icon
          name={icon}
          size={iconSizes.md}
          color={colors.primary}
        />
      </View>

      <Text style={styles.rowLabel}>{label}</Text>
    </Pressable>
  );
}

export function PhotoSourceSheet({
  visible,
  onTakePhoto,
  onChooseGallery,
  onClose,
}: PhotoSourceSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View accessibilityViewIsModal style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          style={styles.scrim}
        />

        <LinearGradient
          colors={SHEET_GRADIENT}
          style={[
            styles.sheet,
            {
              paddingBottom: Math.max(
                insets.bottom,
                MIN_BOTTOM_PADDING
              ),
            },
          ]}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>
              Add a photo
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={onClose}
              style={({ pressed }) => [
                styles.close,
                pressed && styles.pressed,
              ]}
            >
              <Icon
                name="close"
                size={iconSizes.md}
                color={colors.text}
              />
            </Pressable>
          </View>

          <SheetRow
            icon="camera"
            label="Take a photo"
            onPress={onTakePhoto}
          />
          <SheetRow
            icon="image"
            label="Choose from gallery"
            onPress={onChooseGallery}
            isLast
          />

          <View style={styles.cancel}>
            <Button
              label="Cancel"
              variant="secondary"
              onPress={onClose}
            />
          </View>
        </LinearGradient>
      </View>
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
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: SHEET_BORDER,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    overflow: "hidden",
  },

  handle: {
    width: HANDLE_WIDTH,
    height: HANDLE_HEIGHT,
    borderRadius: HANDLE_HEIGHT / 2,
    backgroundColor: SHEET_HANDLE,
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

  row: {
    minHeight: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
    paddingHorizontal: spacing.xs,
  },

  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: ROW_DIVIDER,
  },

  rowIcon: {
    width: ROW_ICON_SIZE,
    height: ROW_ICON_SIZE,
    borderRadius: ROW_ICON_SIZE / 2,
    backgroundColor: ROW_ICON_BG,
    alignItems: "center",
    justifyContent: "center",
  },

  rowLabel: {
    ...typography.label,
    color: colors.text,
  },

  cancel: {
    marginTop: spacing.sm,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});