import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
    Linking,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { PhotoSourceSheet } from "@/components/photo/PhotoSourceSheet";
import { Banner } from "@/components/ui/Banner";
import { Icon } from "@/components/ui/Icon";
import {
    colors,
    iconSizes,
    opacity,
    radius,
    sizes,
    spacing,
    typography,
} from "@/theme";

type PhotoPickerProps = {
  photos: string[];
  onChange: (photos: string[]) => void;
  disabled?: boolean | undefined;
};

type PhotoSource = "camera" | "gallery";

const DENIED_MESSAGES: Record<PhotoSource, string> = {
  camera:
    "Camera access is off. Turn it on in Settings to take a photo, or choose a picture from your gallery.",
  gallery:
    "Photo access is off. Turn it on in Settings to choose a picture, or take a photo with your camera.",
};

const TILE_SIZE = 96;
const TILE_BORDER = 2;
const TILE_OVERHANG = 10;
const REMOVE_CIRCLE = 32;
const REMOVE_RING = 2;
const PICK_QUALITY = 0.8;
// Wait for the sheet to fade out before the system picker opens.
const SHEET_CLOSE_DELAY_MS = 400;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// Returns null when the permission is denied.
async function launch(
  source: PhotoSource
): Promise<ImagePicker.ImagePickerResult | null> {
  if (source === "camera") {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      return null;
    }

    return ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: PICK_QUALITY,
    });
  }

  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    return null;
  }

  return ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsMultipleSelection: true,
    quality: PICK_QUALITY,
  });
}

type PhotoThumbProps = {
  uri: string;
  index: number;
  count: number;
  disabled: boolean;
  onRemove: () => void;
};

function PhotoThumb({
  uri,
  index,
  count,
  disabled,
  onRemove,
}: PhotoThumbProps) {
  return (
    <View style={styles.photo}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Photo ${index + 1} of ${count}`}
        style={styles.photoClip}
      >
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
      </View>

      {disabled ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Remove photo ${index + 1}`}
          onPress={onRemove}
          style={({ pressed }) => [
            styles.remove,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.removeCircle}>
            <Icon
              name="close"
              size={iconSizes.xs}
              color={colors.surface}
            />
          </View>
        </Pressable>
      )}
    </View>
  );
}

export function PhotoPicker({
  photos,
  onChange,
  disabled = false,
}: PhotoPickerProps) {
  const [sheetVisible, setSheetVisible] = useState(false);
  const [denied, setDenied] = useState<PhotoSource | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  async function pickFrom(source: PhotoSource): Promise<void> {
    setSheetVisible(false);
    setIsPicking(true);

    try {
      await wait(SHEET_CLOSE_DELAY_MS);

      const result = await launch(source);

      if (result === null) {
        setDenied(source);
        return;
      }

      setDenied(null);

      if (result.canceled) {
        return;
      }

      const fresh = result.assets
        .map((asset) => asset.uri)
        .filter((uri) => !photos.includes(uri));

      if (fresh.length > 0) {
        onChange([...photos, ...fresh]);
      }
    } catch (error) {
      console.warn("Photo picker failed:", error);
    } finally {
      setIsPicking(false);
    }
  }

  function removePhoto(index: number): void {
    onChange(photos.filter((_, i) => i !== index));
  }

  return (
    <View>
      <View style={styles.tiles}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add photo"
          accessibilityState={{ disabled: disabled || isPicking }}
          disabled={disabled || isPicking}
          onPress={() => setSheetVisible(true)}
          style={({ pressed }) => [
            styles.addTile,
            pressed && styles.pressed,
          ]}
        >
          <Icon
            name="camera"
            size={iconSizes.lg}
            color={colors.primary}
          />
          <Text style={styles.addLabel}>Add photo</Text>
        </Pressable>

        {photos.map((uri, index) => (
          <PhotoThumb
            key={uri}
            uri={uri}
            index={index}
            count={photos.length}
            disabled={disabled}
            onRemove={() => removePhoto(index)}
          />
        ))}
      </View>

      {denied !== null ? (
        <View style={styles.banner}>
          <Banner
            kind="warning"
            message={DENIED_MESSAGES[denied]}
            action={{
              label: "Open Settings",
              onPress: () => {
                void Linking.openSettings();
              },
            }}
          />
        </View>
      ) : null}

      <PhotoSourceSheet
        visible={sheetVisible}
        onTakePhoto={() => {
          void pickFrom("camera");
        }}
        onChooseGallery={() => {
          void pickFrom("gallery");
        }}
        onClose={() => setSheetVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tiles: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.lg,
    paddingTop: spacing.sm,
    paddingRight: TILE_OVERHANG,
  },

  addTile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: radius.md,
    borderWidth: TILE_BORDER,
    borderStyle: "dashed",
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },

  addLabel: {
    ...typography.badge,
    color: colors.primary,
  },

  photo: {
    width: TILE_SIZE,
    height: TILE_SIZE,
  },

  photoClip: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.border,
  },

  remove: {
    position: "absolute",
    top: -TILE_OVERHANG,
    right: -TILE_OVERHANG,
    width: sizes.touch,
    height: sizes.touch,
    alignItems: "center",
    justifyContent: "center",
  },

  removeCircle: {
    width: REMOVE_CIRCLE,
    height: REMOVE_CIRCLE,
    borderRadius: REMOVE_CIRCLE / 2,
    borderWidth: REMOVE_RING,
    borderColor: colors.background,
    backgroundColor: colors.text,
    alignItems: "center",
    justifyContent: "center",
  },

  banner: {
    marginTop: spacing.sm,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});