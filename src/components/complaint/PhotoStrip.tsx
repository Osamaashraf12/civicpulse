import { Image } from "expo-image";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PhotoViewer } from "@/components/complaint/PhotoViewer";
import { Icon } from "@/components/ui/Icon";
import {
  colors,
  iconSizes,
  opacity,
  radius,
  spacing,
  typography,
} from "@/theme";

type PhotoStripProps = {
  photos: string[];
};

const TILE_SIZE = 104;
const BORDER_WIDTH = 1;
const EMPTY_PADDING_Y = 14;

type PhotoTileProps = {
  uri: string;
  label: string;
  onPress: () => void;
};

function PhotoTile({ uri, label, onPress }: PhotoTileProps) {
  const [failed, setFailed] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
    >
      <Icon name="image" size={iconSizes.lg} color={colors.textMuted} />

      {failed ? null : (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          onError={() => setFailed(true)}
        />
      )}
    </Pressable>
  );
}

// The complaint's pictures. A tap opens the full-screen viewer.
export function PhotoStrip({ photos }: PhotoStripProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <View style={styles.empty}>
        <Icon name="image" size={iconSizes.sm} color={colors.textMuted} />
        <Text style={styles.emptyText}>No pictures were added.</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.strip}
      >
        {photos.map((uri, index) => (
          <PhotoTile
            key={`${index}-${uri}`}
            uri={uri}
            label={`Open photo ${index + 1} of ${photos.length}`}
            onPress={() => setOpenIndex(index)}
          />
        ))}
      </ScrollView>

      <PhotoViewer
        photos={photos}
        index={openIndex}
        onChangeIndex={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  strip: {
    gap: spacing.md,
  },

  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  empty: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: EMPTY_PADDING_Y,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: BORDER_WIDTH,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  emptyText: {
    ...typography.body,
    color: colors.textMuted,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
