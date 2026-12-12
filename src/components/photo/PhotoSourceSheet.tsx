import { Pressable, StyleSheet, Text, View } from "react-native";

import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  colors,
  iconSizes,
  opacity,
  spacing,
  typography,
} from "@/theme";

type PhotoSourceSheetProps = {
  visible: boolean;
  onTakePhoto: () => void;
  onChooseGallery: () => void;
  onClose: () => void;
};

const ROW_DIVIDER = "rgba(15, 110, 110, 0.16)";
const ROW_ICON_BG = "rgba(15, 110, 110, 0.10)";
const ROW_HEIGHT = 64;
const ROW_ICON_SIZE = 40;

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
        <Icon name={icon} size={iconSizes.md} color={colors.primary} />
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
  return (
    <BottomSheet visible={visible} title="Add a photo" onClose={onClose}>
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
        <Button label="Cancel" variant="secondary" onPress={onClose} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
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
